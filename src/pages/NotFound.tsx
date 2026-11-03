import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Page } from "@/components/PageBits";

export default function NotFound() {
  return (
    <Page>
      <section className="bg-hero min-h-[70vh] flex items-center">
        <div className="container mx-auto px-4 text-center">
          <p className="font-mono-data text-primary text-6xl font-bold mb-4">404</p>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-primary-foreground tracking-tighter mb-4">Page not found</h1>
          <p className="text-primary-foreground/75 max-w-md mx-auto mb-8">That address doesn't exist. It may have been removed or the link may have a typo.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" asChild><Link to="/">Go to home page</Link></Button>
            {/*<Button variant="hero-outline" size="lg" asChild><Link to="/projects">See my work</Link></Button>*/}
          </div>
        </div>
      </section>
    </Page>
  );
}
