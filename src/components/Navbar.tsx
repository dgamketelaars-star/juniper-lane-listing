import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AGENCY, navLinks } from "@/data/listing";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-colors duration-300", solid ? "bg-primary" : "bg-gradient-to-b from-black/70 to-transparent")}>
      <nav aria-label="Main" className="container flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="inline-block py-2 font-heading text-xl font-semibold text-white">{AGENCY}</a>
        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.slice(0, 3).map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-block px-3 py-3 text-sm text-white transition-colors hover:text-white">{l.label}</a>
            </li>
          ))}
          <li><a href="#viewing" className="btn-accent ml-3 min-h-11 px-5 text-sm">Book a viewing</a></li>
        </ul>
        <button id="menu-button" type="button" onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-white/15 bg-primary md:hidden">
          <ul className="container flex flex-col py-4">
            {navLinks.slice(0, 3).map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-white">{l.label}</a>
              </li>
            ))}
            <li className="mt-3"><a href="#viewing" onClick={() => setOpen(false)} className="btn-accent w-full">Book a viewing</a></li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
