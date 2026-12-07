import { signIn } from "@/auth";
import Link from "next/link";
import { isStudioAuthConfigured } from "@/lib/studio/authz";

export const metadata = { title: "Website Studio sign in | Kordex" };

export default function WebsiteStudioSignInPage() {
  const configured = isStudioAuthConfigured();

  return (
    <div className="studio-login-page">
      <section className="studio-login-card" aria-labelledby="studio-login-title">
        <span className="studio-mark" aria-hidden="true">
          K
        </span>
        <p className="studio-eyebrow">PRIVATE MARKETING SITE ADMIN</p>
        <h1 id="studio-login-title">Kordex Website Studio</h1>
        {configured ? (
          <>
            <p>Sign in with the configured owner GitHub account to manage website media.</p>
            <form
              action={async () => {
                "use server";
                await signIn("github", { redirectTo: "/admin" });
              }}
            >
              <button className="studio-button studio-button-primary" type="submit">
                Continue with GitHub
              </button>
            </form>
          </>
        ) : (
          <div className="studio-configuration-notice" role="status">
            <b>Owner sign-in is not configured.</b>
            <p>
              Studio is closed until AUTH_SECRET, AUTH_GITHUB_ID, AUTH_GITHUB_SECRET, and
              STUDIO_OWNER_GITHUB_LOGIN are set on the server.
            </p>
          </div>
        )}
        <Link className="studio-back-link" href="/">
          Return to Kordex
        </Link>
      </section>
    </div>
  );
}
