import { ExternalLink, ArrowRight, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { projects, practiceNote, profile, experience } from "@/data/site";
import { designCampaigns, featuredPhotos } from "@/data/media";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export default function ProjectsPage() {
  return (
    <Page>
      <PageHero
        title="Work"
        subtitle="Front-end websites, graphic design campaigns and personal photography."
      />
      <nav aria-label="Work categories" className="border-b border-border bg-card">
        <div className="container mx-auto px-4 flex flex-wrap gap-3 py-4">
          {[['websites', 'Websites'], ['design', 'Graphic design'], ['photography', 'Photography']].map(([id, label]) => <Button key={id} variant="ghost" asChild><a href={`#${id}`}>{label}</a></Button>)}
        </div>
      </nav>
      <section id="websites" className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-10">
          <div><h2 className="text-3xl text-foreground mb-3">Websites</h2><p className="text-muted-foreground">Front-end concepts and my personal portfolio. The internship practice projects are not the actual companies' official websites.</p></div>
          {projects.map((p, i) => (
            <FadeUp key={p.name}>
              <article className="bg-card rounded-xl overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-2">
                <a href={p.url} target="_blank" rel="noreferrer" className={`block aspect-video lg:aspect-auto overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </a>
                <div className="p-8 lg:p-10">
                  <p className="text-sm font-medium text-primary mb-1">{p.type} – front-end</p>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{p.name}</h3>
                  <p className="text-xs italic text-muted-foreground mb-4">{p.isPractice ? practiceNote : "Personal portfolio — this website."}</p>
                  <p className="text-muted-foreground leading-relaxed mb-5">{p.description}</p>
                  <ul className="space-y-2 mb-5">
                    {p.details.map((d) => (
                      <li key={d.label} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span><strong className="text-foreground">{d.label}:</strong> {d.text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.stack.map((s) => <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-mono-data">{s}</span>)}
                  </div>
                  <Button asChild><a href={p.url} target="_blank" rel="noreferrer">{p.linkLabel} <ExternalLink className="ml-2 h-4 w-4" /></a></Button>
                </div>
              </article>
            </FadeUp>
          ))}
          <p className="text-center text-muted-foreground">
            More code is on my <a href={profile.github} target="_blank" rel="noreferrer" className="text-primary hover:underline underline-offset-4">GitHub profile</a>, and you can find me on <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-primary hover:underline underline-offset-4">LinkedIn</a>.
          </p>
        </div>
      </section>
      <section id="design" className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-foreground mb-3">Graphic design</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-10">Social media posters designed while working under <strong className="text-foreground">RichlyRich Limited</strong>, a marketing agency, during my internship ({experience.dates}). The campaigns below are grouped by client company.</p>
          <div className="space-y-14">{designCampaigns.map((campaign) => <div key={campaign.company}><h3 className="text-xl text-foreground mb-5">{campaign.company} <span className="text-sm font-normal text-muted-foreground">· {campaign.items.length} designs</span></h3><PortfolioGallery items={campaign.items} kind="design" /></div>)}</div>
        </div>
      </section>
      <section id="photography" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-foreground mb-3">Photography</h2>
          <p className="text-muted-foreground mb-8">A personal practice in light, composition and moments worth keeping.</p>
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 [&>*]:mb-3">
            {featuredPhotos.slice(0, 7).map((item) => (
              <div key={item.title} className="break-inside-avoid overflow-hidden rounded-md">
                <img src={item.image} alt={item.title} loading="lazy" className="w-full h-auto block" />
              </div>
            ))}
            {featuredPhotos[7] && <Link to="/photography" className="relative block break-inside-avoid overflow-hidden rounded-md group" aria-label="Show more photographs">
              <img src={featuredPhotos[7].image} alt={featuredPhotos[7].title} loading="lazy" className="w-full h-auto block" />
              <span className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Show more <ArrowRight className="h-4 w-4" /></span>
              </span>
            </Link>}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="outline" asChild><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" />Instagram</a></Button>
          </div>
          <div className="mt-12 border-t border-border pt-8"><h3 className="text-xl text-foreground mb-3">Media interests</h3><p className="text-muted-foreground">Alongside photography, I have a growing interest in videography and sound engineering — exploring visual storytelling, editing, recording and mixing.</p></div>
        </div>
      </section>
      <ContactCta />
    </Page>
  );
}
