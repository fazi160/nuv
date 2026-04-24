import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/recruitment", label: "HR_Services" },
  { to: "/it-services", label: "IT_Services" },
  { to: "/staff-augmentation", label: "Augmentation" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-stretch justify-between px-6 md:px-8">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="block size-4 bg-gradient-brand transition-transform group-hover:rotate-45" />
          <span className="font-mono text-sm font-bold uppercase tracking-[0.2em]">
            Nuvo<span className="text-gradient">.Informatics</span>
          </span>
        </Link>
        <nav className="hidden h-full items-stretch font-mono text-xs md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center border-l border-border px-5 text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-2 my-2 flex items-center bg-gradient-brand px-5 font-bold uppercase tracking-wider text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Initiate →
          </Link>
        </nav>
        <Link
          to="/contact"
          className="md:hidden flex items-center bg-gradient-brand px-4 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground"
        >
          Initiate
        </Link>
      </div>
    </header>
  );
}
