import { Camera, Palette, Video, AudioLines, ImagePlus, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/MotionWrappers";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { profile } from "@/data/site";

/*
 * To showcase your work, replace a placeholder with an item like:
 *   { title: "Project name", caption: "Short description", image: "https://..." }
 */
type Item = { title: string; caption: string; image?: string };

const photography: Item[] = Array.from({ length: 6 }, (_, i) => ({ title: `Photo ${i + 1}`, caption: "Your photograph goes here" }));
const design: Item[] = Array.from({ length: 6 }, (_, i) => ({ title: `Design ${i + 1}`, caption: "Your design work goes here" }));

function Gallery({ items, aspect }: { items: Item[]; aspect: string }) {
  return (
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <StaggerItem key={item.title}>
          <figure className="bg-card rounded-xl overflow-hidden shadow-card">
            {item.image ? (
              <img src={item.image} alt={item.title} className={`w-full ${aspect} object-cover`} />
            ) : (
              <div className={`w-full ${aspect} bg-muted border-2 border-dashed border-border flex flex-col items-center justify-center text-muted-foreground`}>
                <ImagePlus className="h-8 w-8 mb-2" />
                <span className="text-sm">Placeholder</span>
              </div>
            )}
            <figcaption className="p-4">
              <p className="font-semibold text-foreground">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.caption}</p>
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

function SectionHead({ icon: Icon, title, text }: { icon: typeof Camera; title: string; text: string }) {
  return (
    <FadeUp className="mb-10 max-w-2xl">
      <Icon className="h-9 w-9 text-primary mb-3" />
      <h2 className="text-3xl font-bold text-foreground mb-2">{title}</h2>
      <p className="text-muted-foreground leading-relaxed">{text}</p>
    </FadeUp>
  );
}

export default function CreativePage() {
  return (
    <Page>
      <PageHero title="Design & photography" subtitle="Visual work beyond the browser — graphic design, photography and a growing practice in media production." />

      <section id="design" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHead icon={Palette} title="Graphic design" text="Brand visuals, layouts and social media assets designed to communicate clearly and stay consistent across every touchpoint." />
          <Gallery items={design} aspect="aspect-[4/3]" />
        </div>
      </section>

      <section id="photography" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHead icon={Camera} title="Photography" text="A personal practice focused on light, composition and moments worth keeping." />
          <Gallery items={photography} aspect="aspect-square" />
          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" /> More on Instagram {profile.instagramHandle}</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <FadeUp><h2 className="text-3xl font-bold text-foreground mb-8">Media interests</h2></FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Camera, title: "Photography", text: "Portraits, events and street photography as an ongoing creative practice." },
              { icon: Video, title: "Videography", text: "Visual storytelling through filming, framing and editing." },
              { icon: AudioLines, title: "Sound engineering", text: "Recording, mixing and shaping clean, balanced audio." },
            ].map((m) => (
              <FadeUp key={m.title}>
                <div className="bg-card rounded-xl p-6 shadow-card h-full">
                  <m.icon className="h-8 w-8 text-primary mb-3" />
                  <h3 className="text-lg font-bold text-foreground mb-1">{m.title}</h3>
                  <p className="text-sm text-muted-foreground">{m.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      <ContactCta />
    </Page>
  );
}
