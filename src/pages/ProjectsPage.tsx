import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { projects, practiceNote, profile } from "@/data/site";

export default function ProjectsPage() {
  return (
    <Page>
      <PageHero
        title="Work"
        subtitle="Three websites I designed and built, all live online. They're practice projects from my internship, not production sites for the named businesses — the company names are fictional briefs, used to make the work feel real."
      />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-10">
          {projects.map((p, i) => (
            <FadeUp key={p.name}>
              <article className="bg-card rounded-xl overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-2">
                <a href={p.url} target="_blank" rel="noreferrer" className={`block aspect-video lg:aspect-auto overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </a>
                <div className="p-8 lg:p-10">
                  <p className="text-sm font-medium text-primary mb-1">{p.type} – front-end</p>
                  <h2 className="text-2xl font-bold text-foreground mb-2">{p.name}</h2>
                  <p className="text-xs italic text-muted-foreground mb-4">{practiceNote}</p>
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
      <ContactCta />
    </Page>
  );
}
