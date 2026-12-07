import { redirect } from "next/navigation";
import { getStudioAccess } from "@/lib/studio/authz";
import { StudioSidebar } from "@/components/website-studio/studio-sidebar";

export const dynamic = "force-dynamic";

export default async function PrivateStudioLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const access = await getStudioAccess();
  if (!access.allowed) redirect("/admin/sign-in");

  return (
    <div className="studio-shell">
      <StudioSidebar ownerLogin={access.login} />
      <div className="studio-main">{children}</div>
    </div>
  );
}
