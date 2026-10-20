import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/data/meta";

const SITE = "https://yattibtumaini.lovable.app";

function setMeta(selector: string, attr: string, key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Updates the tab title, description and share tags on every page change. */
export function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pageMeta(pathname);
    document.title = meta.title;
    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", SITE + pathname);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = SITE + pathname;
  }, [pathname]);
  return null;
}

const CONSENT_KEY = "cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(!localStorage.getItem(CONSENT_KEY));
  }, []);
  if (!visible) return null;
  const choose = (value: "accepted" | "declined") => {
    localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
  };
  return (
    <div role="dialog" aria-label="Cookie notice" className="fixed bottom-20 lg:bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-[60] bg-card border border-border rounded-xl shadow-card p-5">
      <p className="text-sm text-muted-foreground">
        This site stores your theme choice and uses privacy-friendly visit statistics. No advertising trackers.{" "}
        <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy policy</Link>
      </p>
      <div className="flex gap-2 mt-4">
        <Button size="sm" onClick={() => choose("accepted")}>Accept</Button>
        <Button size="sm" variant="outline" onClick={() => choose("declined")}>Decline</Button>
      </div>
    </div>
  );
}

/** Small contact bar fixed to the bottom of phone screens once the visitor scrolls. */
export function StickyMobileCta() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show || pathname === "/contact" || pathname === "/thank-you") return null;
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-card/95 backdrop-blur-sm border-t border-border p-3 flex gap-3">
      <Button asChild className="flex-1"><Link to="/contact">Start a project</Link></Button>
      <Button asChild variant="outline" className="flex-1"><Link to="/projects">See my work</Link></Button>
    </div>
  );
}
