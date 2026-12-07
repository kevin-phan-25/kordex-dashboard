import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

const ownerLogin = process.env.STUDIO_OWNER_GITHUB_LOGIN?.trim().toLowerCase();
const authReady = Boolean(
  process.env.AUTH_SECRET &&
  process.env.AUTH_GITHUB_ID &&
  process.env.AUTH_GITHUB_SECRET &&
  ownerLogin,
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID || "studio-not-configured",
      clientSecret: process.env.AUTH_GITHUB_SECRET || "studio-not-configured",
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/admin/sign-in" },
  callbacks: {
    async signIn({ profile }) {
      const login = typeof profile?.login === "string" ? profile.login.toLowerCase() : "";
      return authReady && login !== "" && login === ownerLogin;
    },
    async jwt({ token, profile }) {
      if (typeof profile?.login === "string") token.githubLogin = profile.login.toLowerCase();
      return token;
    },
    async session({ session, token }) {
      if (session.user && typeof token.githubLogin === "string")
        session.user.githubLogin = token.githubLogin;
      return session;
    },
  },
});
