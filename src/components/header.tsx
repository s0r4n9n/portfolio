import Link from "next/link";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#activity", label: "Activity" },
  { href: "#about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-2xl items-center justify-between px-8">
        <Link href="/" className="font-mono text-sm">s0r4n9n</Link>
        <ul className="flex gap-6 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-foreground">{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
