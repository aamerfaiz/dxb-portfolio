const navItems = [
  { href: "#identity", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#case-studies", label: "Work" },
  { href: "#stack", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const mobileNavItems = [
  { href: "#identity", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function FloatingNavbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="container pt-4">
        <nav className="pointer-events-auto rounded-xl border border-border/60 bg-background/20 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center justify-center gap-1 whitespace-nowrap md:hidden">
            {mobileNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2.5 py-1.5 font-mono text-[11px] text-text-secondary transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center justify-center gap-1 whitespace-nowrap">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
