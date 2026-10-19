import { ArrowRight, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { profile } from "@/data/site";
import { photography, photographyAlbum } from "@/data/media";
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
          <PortfolioGallery items={photography} kind="photo" />
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild><a href={photographyAlbum} target="_blank" rel="noreferrer">Full album <ArrowRight className="h-4 w-4" /></a></Button>
            <Button variant="outline" asChild><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" />Instagram</a></Button>
          </div>
        </div>
      </section>
      <ContactCta />
    </Page>
  );
}
