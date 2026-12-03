import { NextResponse, type NextRequest } from "next/server";
import { authClient, authConfigured } from "./lib/auth";

export async function proxy(request: NextRequest) {
  const login = new URL("/sign-in", request.url);
  let response = NextResponse.next({ request });
  if (authConfigured()) {
    const auth = authClient({
      getAll: () => request.cookies.getAll(),
      setAll(updates, headers) {
        for (const { name, value } of updates) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of updates) response.cookies.set(name, value, options);
        for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
      },
    });
    const { data: { user } } = await auth.auth.getUser();
    if (user) {
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
  }
  const redirect = NextResponse.redirect(login, 303);
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  redirect.headers.set("Cache-Control", "private, no-store");
  return redirect;
}

export const config = { matcher: ["/"] };
