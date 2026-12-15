import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function actionClient() {
  const jar = await cookies();
  return authClient({
    getAll: () => jar.getAll(),
    setAll(updates) {
      for (const { name, value, options } of updates) jar.set(name, value, options);
    },
  });
}

export function authConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);
}

export function authClient(cookies: CookieMethodsServer) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Configure Supabase Auth in .env.local.");
  return createServerClient(url, key, { cookies, cookieOptions: { httpOnly: true } });
}
