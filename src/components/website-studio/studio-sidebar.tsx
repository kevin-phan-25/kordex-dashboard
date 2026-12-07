import Link from "next/link";
import {
  ArrowLeft,
  ClipboardList,
  Images,
  LayoutDashboard,
  Palette,
  Settings2,
} from "lucide-react";
import { signOut } from "@/auth";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/media", label: "Media library", icon: Images },
  { href: "/admin/branding", label: "Branding", icon: Palette },
  { href: "/admin/pages", label: "Image placements", icon: ClipboardList },
  { href: "/admin/history", label: "History", icon: ClipboardList },
  { href: "/admin/settings", label: "Settings", icon: Settings2 },
];

export function StudioSidebar({ ownerLogin }: { ownerLogin: string }) {
  return (
    <aside className="studio-sidebar" aria-label="Website Studio navigation">
      <Link className="studio-wordmark" href="/admin">
        <span className="studio-mark" aria-hidden="true">
          K
        </span>
        <span>
          <b>KORDEX</b>
          <small>WEBSITE STUDIO</small>
        </span>
      </Link>
      <nav className="studio-nav">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link href={href} key={href}>
            <Icon size={17} aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="studio-sidebar-bottom">
        <span className="studio-owner-chip">Signed in as @{ownerLogin}</span>
        <Link href="/">
          <ArrowLeft size={15} aria-hidden="true" />
          Public website
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/sign-in" });
          }}
        >
          <button type="submit">Sign out</button>
        </form>
      </div>
    </aside>
  );
}
