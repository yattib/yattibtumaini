import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Github, Linkedin, Instagram, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { profile } from "@/data/site";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

{
  /*import brandMark from "@/assets/yattib-tumaini-mark.svg.asset.json";*/
}

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Work", path: "/projects" },
  { label: "CV", path: "/cv" },
  { label: "Contact", path: "/contact" },
];

const isActivePath = (current: string, path: string) =>
  path === "/" ? current === "/" : current.startsWith(path);

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/yattiblogo.svg"
        alt="Logo"
        className="h-20 w-24 shrink-0 object-contain"
      />
      <span className="text-lg font-bold sm:text-xl"></span>
    </span>
  );
}

function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="site-header fixed top-0 z-50 w-full border-b backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link to="/" className="header-brand">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActivePath(location.pathname, link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`header-link relative px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "is-active" : ""
                }`}>
                {link.label}
                {active && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <Button
            className="header-icon"
            variant="ghost"
            size="icon"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label={
              resolvedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              resolvedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }>
            {resolvedTheme === "dark" ? <Sun /> : <Moon />}
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-card p-6">
              <div className="mobile-sheet-brand mb-8 rounded-md p-3">
                <Logo />
              </div>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActivePath(location.pathname, link.path)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-sm text-secondary-foreground/70 leading-relaxed">
              Front-end developer and graphic designer, crafting accessible
              interfaces with a strong visual identity.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Pages</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-primary transition-colors">
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="hover:text-primary transition-colors">
                  {profile.phone}
                </a>
              </li>

              <li>{profile.location}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Elsewhere</h4>
            <div className="flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-full bg-secondary-foreground/10 hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full bg-secondary-foreground/10 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-full bg-secondary-foreground/10 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-secondary-foreground/70 mt-4">
              Available for new projects
            </p>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/15 mt-10 pt-6 text-center text-xs text-secondary-foreground/50">
          © {new Date().getFullYear()} Yattib Tumaini. All rights reserved. ·{" "}
          <Link to="/privacy" className="hover:text-primary">
            Privacy
          </Link>{" "}
          ·{" "}
          <Link to="/terms" className="hover:text-primary">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[73px] pb-16 lg:pb-0">
        <AnimatePresence mode="wait">{children}</AnimatePresence>
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-[73px] pb-16 lg:pb-0">
        <AnimatePresence mode="wait">{children}</AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
