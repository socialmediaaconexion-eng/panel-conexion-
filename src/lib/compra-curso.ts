import "server-only";
import { conPrecioVigente } from "@/lib/precio-alma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { crearLinkBold, boldConfigurado } from "@/lib/bold";
import { urlWompi, wompiConfigurado } from "@/lib/wompi";

// Fer, 16-dic-2026: "tenemos problemas con Wompi, por ahora pon el carrito de Bold". Los cursos cobran SIEMPRE con Bold,
// aunque estén las llaves de Wompi en Vercel. Para volver a Wompi en pesos, cambiar a true (y hacer una compra de prueba).
const USAR_WOMPI_EN_CURSOS = false;
import { COOKIE_INSCRIPCION, siteUrl, monedaDePais } from "@/lib/workshop";
import { configCurso } from "@/lib/cursos-embudo";
import { esCorreoDelEquipo, registrarEventoCurso } from "@/lib/workshop-acceso";

// Compra de un curso (ALMA, HOY SÍ…): alumno + inscripción pendiente_pago + cobro + checkout.
// Pasarela (Fer, 15-dic-2026): en pesos se paga con Wompi (tarjeta, PSE, Nequi), con la cuenta propia de Conexión.
// En dólares sigue Bold. Si Bold no está configurado, quien paga desde fuera también paga con Wompi, en pesos.
// La activación llega después (cron /api/cron/workshop, página de gracias o panel) al ver el link pagado.
// Cada landing tiene su server action que llama a esta función con su slug.
export async function procesarCompra(slug: string, formData: FormData): Promise<string | null> {
  const cfg = configCurso(slug);
  if (!cfg.ventaAbierta) return cfg.avisoCerrado ?? "Las inscripciones todavía no están abiertas. Déjanos tus datos en la lista de espera y te avisamos.";
  const t = (k: string, n = 200) => String(formData.get(k) ?? "").trim().slice(0, n);
  if (t("empresa_web")) return null; // trampa para bots
  const nombre = t("nombre", 120);
  const email = t("email", 160).toLowerCase();
  const whatsapp = t("whatsapp", 40);
  // El país decide el precio (decisión de Fer): Colombia → COP con IVA incluido (PSE, Nequi o tarjeta); resto → USD sin IVA.
  const pais = t("pais", 60);
  if (!cfg.paises.includes(pais)) return "Elige tu país para mostrarte el precio correcto.";
  if (!nombre || !email || !whatsapp) return "Completa tu nombre, tu correo y tu WhatsApp.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Ese correo no parece válido. Revísalo: ahí te llega el acceso.";
  if (whatsapp.replace(/\D/g, "").length < 10) return "Escribe tu WhatsApp con el indicativo del país (por ejemplo, +57 300 000 0000).";

  const admin = createAdminClient();
  const { data: cursoDb } = await admin.from("cursos").select("id, titulo, precio_usd, precio_cop").eq("slug", cfg.slug).eq("activo", true).maybeSingle();
  if (!cursoDb) return "Este curso no está disponible en este momento.";
  // ALMA cobra el precio vigente por fecha (lanzamiento / flash del 31-dic / regular): ver precio-alma.ts.
  const curso = conPrecioVigente(cfg.slug, cursoDb);
  // Solo se cobra en COP si el curso tiene precio_cop cargado; si no, todos pagan en USD con tarjeta.
  const conWompi = USAR_WOMPI_EN_CURSOS && wompiConfigurado() && Number(curso.precio_cop) > 0;
  const moneda = Number(curso.precio_cop) > 0 && (monedaDePais(pais) === "COP" || (conWompi && !boldConfigurado())) ? "COP" : "USD";
  const pasarela = moneda === "COP" && conWompi ? "wompi" : "bold";
  const monto = Number(moneda === "COP" ? curso.precio_cop : curso.precio_usd);
  if (!monto || monto <= 0) return moneda === "USD" ? "Por ahora el pago es solo en pesos colombianos." : "Por ahora el pago es solo en dólares.";
  if (await esCorreoDelEquipo(email, admin)) return "Ese correo pertenece al equipo de Conexión. Usa otro correo para comprar.";
  if (pasarela === "bold" && !boldConfigurado()) return "El pago en línea todavía no está habilitado. Escríbenos y te ayudamos a completar tu compra.";

  // Alumno por correo (sin duplicar): si ya existe, se conserva y se completa el WhatsApp si faltaba.
  const { data: existente } = await admin.from("alumnos").select("id, whatsapp").eq("email", email).maybeSingle();
  let alumnoId = existente?.id as string | undefined;
  if (!alumnoId) {
    const { data, error } = await admin.from("alumnos").insert({ nombre, email, whatsapp }).select("id").single();
    if (error || !data) return "No pudimos guardar tus datos. Intenta de nuevo en un momento.";
    alumnoId = data.id;
  } else if (!existente?.whatsapp) {
    await admin.from("alumnos").update({ whatsapp }).eq("id", alumnoId);
  }

  const rastreo = {
    sesion: t("sesion", 64) || null,
    utm_source: t("utm_source") || null, utm_medium: t("utm_medium") || null,
    utm_campaign: t("utm_campaign") || null, utm_content: t("utm_content") || null,
  };

  const { data: previa } = await admin.from("inscripciones").select("id, estado").eq("alumno_id", alumnoId).eq("curso_id", curso.id).maybeSingle();
  if (previa?.estado === "activa") redirect(`/curso/login?e=ya-activo${cfg.tema === "alma" ? "" : `&curso=${cfg.slug}`}`);

  const iva = moneda === "COP" ? " (IVA incluido)" : "";
  const { data: cobro, error: eCobro } = await admin.from("cobros")
    .insert({ cliente_nombre: nombre, cliente_email: email, cliente_telefono: whatsapp, concepto: `${cfg.marca}${iva}`, moneda, monto, estado: "borrador" })
    .select("id").single();
  if (eCobro || !cobro) return "No pudimos preparar tu pago. Intenta de nuevo en un momento.";

  let inscripcionId = previa?.id as string | undefined;
  // origen "pago_bold" = pago en línea (la base solo acepta pago_bold o manual); la pasarela real queda en el cobro.
  const datos = { estado: "pendiente_pago", origen: "pago_bold", cobro_id: cobro.id, moneda, monto, pais, ...rastreo };
  if (inscripcionId) {
    // Una compra anterior sin pagar (o revocada) se reutiliza con el cobro nuevo.
    await admin.from("inscripciones").update(datos).eq("id", inscripcionId);
  } else {
    const { data, error } = await admin.from("inscripciones").insert({ alumno_id: alumnoId, curso_id: curso.id, ...datos }).select("id").single();
    if (error || !data) return "No pudimos preparar tu inscripción. Intenta de nuevo en un momento.";
    inscripcionId = data.id;
  }

  const jar = await cookies();
  const guardarCookie = () => jar.set(COOKIE_INSCRIPCION, inscripcionId!, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 14 * 86400 });

  if (pasarela === "wompi") {
    const url = urlWompi({ cobroId: cobro.id, montoCop: monto, sitio: siteUrl(), email, nombre, volver: `${siteUrl()}${cfg.ruta}/gracias?i=${inscripcionId}` });
    await admin.from("cobros").update({ url, estado: "pendiente", error: null }).eq("id", cobro.id);
    await registrarEventoCurso("checkout", rastreo, admin, cfg.slug);
    guardarCookie();
    redirect(url);
  }

  const r = await crearLinkBold({
    // La descripción la ve el comprador en el checkout de Bold: en COP aclara "IVA incluido".
    monto, moneda, descripcion: `${cfg.marca}${moneda === "COP" ? " · IVA incluido" : ""}`, referencia: `${cfg.refBold}-${cobro.id.slice(0, 8)}`, email,
    venceDias: 2, callbackUrl: `${siteUrl()}${cfg.ruta}/gracias`,
  });
  if (!r.ok) {
    await admin.from("cobros").update({ error: r.error }).eq("id", cobro.id);
    return "No pudimos abrir el pago con Bold. Intenta de nuevo en unos minutos.";
  }
  await admin.from("cobros").update({ bold_link: r.link, url: r.url, estado: "pendiente", error: null }).eq("id", cobro.id);
  await registrarEventoCurso("checkout", rastreo, admin, cfg.slug);

  // La página de gracias sabe qué inscripción mostrar aunque Bold no devuelva parámetros.
  guardarCookie();
  redirect(r.url);
}
