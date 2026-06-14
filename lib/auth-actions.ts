"use server";

import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "./supabase/server";

export async function login(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;

  if (!email || !password) {
    redirect("/login?error=Introduce email y contraseña.");
  }

  if (!isSupabaseConfigured()) {
    redirect("/login?error=Supabase no está configurado en este entorno.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(`/login?error=${encodeURIComponent("Credenciales incorrectas.")}`);
  }

  redirect("/");
}

export async function logout() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}
