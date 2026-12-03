"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authClient, authConfigured } from "../lib/auth";

async function actionClient() {
  const jar = await cookies();
  return authClient({
    getAll: () => jar.getAll(),
    setAll(updates) {
      for (const { name, value, options } of updates) jar.set(name, value, options);
    },
  });
}

export async function signIn(form: FormData) {
  if (!authConfigured()) redirect("/sign-in");
  const email = form.get("email");
  const password = form.get("password");
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    redirect("/sign-in?error=credentials");
  }
  const client = await actionClient();
  const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
  if (error) redirect(error.code === "invalid_credentials" ? "/sign-in?error=credentials" : "/sign-in?error=unavailable");
  redirect("/");
}

export async function signOut() {
  const client = await actionClient();
  const { error } = await client.auth.signOut({ scope: "local" });
  if (error) redirect("/?error=sign-out");
  redirect("/sign-in");
}
