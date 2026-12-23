"use server";

import { requireSeller } from "@/lib/auth";
import type { Estado } from "../leads/actions";

// Cambia la contraseña de quien tiene la sesión abierta. Pide la actual para que nadie lo haga con un computador prestado.
export async function cambiarClave(_prev: Estado, formData: FormData): Promise<Estado> {
  const { supabase } = await requireSeller();
  const actual = String(formData.get("actual") ?? "");
  const nueva = String(formData.get("nueva") ?? "");
  if (nueva.length < 8) return { error: "La contraseña nueva necesita al menos 8 caracteres." };
  if (nueva !== String(formData.get("repetir") ?? "")) return { error: "Las dos contraseñas nuevas no coinciden." };
  if (nueva === actual) return { error: "La contraseña nueva debe ser distinta de la actual." };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return { error: "Tu sesión venció. Vuelve a entrar e inténtalo de nuevo." };
  const { error: malaClave } = await supabase.auth.signInWithPassword({ email: user.email, password: actual });
  if (malaClave) return { error: "La contraseña actual no es correcta." };

  const { error } = await supabase.auth.updateUser({ password: nueva });
  if (error) return { error: "No se pudo cambiar. Prueba con una más larga, con letras y números." };
  return { ok: "Listo, tu contraseña quedó cambiada." };
}
