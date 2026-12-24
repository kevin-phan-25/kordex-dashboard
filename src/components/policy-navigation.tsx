import Link from "next/link";

export type PolicyLink = { href: string; label: string };

export function PolicyNavigation({ items }: { items: PolicyLink[] }) {
  return (
    <nav className="policy-navigation" aria-label="On this page">
      <span>ON THIS PAGE</span>
      <ul>
        {items.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
