import { authConfigured } from "../../lib/auth";
import { signIn } from "../auth-actions";

export const metadata = { title: "Sign in · Vinyl Vault" };

export default async function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  const { error } = await searchParams;
  return (
    <>
      <header className="masthead"><span className="brand">Vinyl Vault</span></header>
      <main>
        <h1>Collector sign-in</h1>
        {authConfigured() ? (
          <form action={signIn} className="auth-form">
            <label>Email<input name="email" type="email" autoComplete="username" required /></label>
            <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
            {error && <p role="alert">{error === "credentials" ? "Check your email and password and try again." : "Sign-in is unavailable. Please try again later."}</p>}
            <button type="submit">Sign in</button>
          </form>
        ) : <p role="status">Collector sign-in is awaiting Supabase setup.</p>}
      </main>
    </>
  );
}
