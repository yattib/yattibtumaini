{
  /*import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { profile } from "@/data/site";
import { allPhotos, photographyAlbum } from "@/data/media";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export default function PhotographyPage() {
  return (
    <Page>
      <PageHero
        title="Photography"
        subtitle="A personal practice in light, composition and moments worth keeping."
      />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <PortfolioGallery items={allPhotos} kind="photo" />
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild><a href={photographyAlbum} target="_blank" rel="noreferrer">Full album</a></Button>
            <Button variant="outline" asChild><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" />Instagram</a></Button>
          </div>
        </div>
      </section>
      <ContactCta />
    </Page>
  );
}*/
}

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Instagram, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { profile } from "@/data/site";
import { WorkWithMeModal } from "@/pages/Form";

export default function PhotographyPage() {
  {
    /*Dynamically load the Elfsight script so it works reliably in client-side navigation*/
  }
  useEffect(() => {
    const scriptSrc = "https://elfsightcdn.com/platform.js";
    if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
      const script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <Page>
      <PageHero
        title="Photography"
        subtitle="A personal practice in light, composition and moments worth keeping."
      />

      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Top navigation back to the unified Work page */}
          <div className="mb-8">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="gap-2 text-muted-foreground hover:text-foreground">
              <Link to="/projects">
                <ArrowLeft className="h-4 w-4" />
                Back to Work
              </Link>
            </Button>
          </div>

          {/* Elfsight Photo Gallery widget container */}
          <div
            className="elfsight-app-99da801d-d312-4211-8e2b-4a9a3c51d442 min-h-[500px]"
            data-elfsight-app-lazy
          />

          {/* Action buttons below the gallery */}
          <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <WorkWithMeModal
                trigger={
                  <Button size="lg" className="gap-2">
                    <Sparkles className="h-4 w-4" />
                    Book a shoot
                  </Button>
                }
              />
              <Button variant="outline" size="lg" asChild>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="gap-2">
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
              </Button>
            </div>

            <Button variant="ghost" asChild>
              <Link to="/projects" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                All projects
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <ContactCta />
    </Page>
  );
}
