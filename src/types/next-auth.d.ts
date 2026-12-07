import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      githubLogin?: string;
    } & Session["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    githubLogin?: string;
  }
}
