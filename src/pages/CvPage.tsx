import { Link } from "react-router-dom";
import { FileDown, Mail, Phone, MapPin, Github, Linkedin, Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero } from "@/components/PageBits";
import { profile, projects, education, skills, experience, practiceNote } from "@/data/site";
import cvAsset from "@/assets/cv.pdf.asset.json";

function Heading({ children }: { children: string }) {
  return <h2 className="text-xl font-bold text-foreground border-b border-border pb-2 mb-4">{children}</h2>;
}

export default function CvPage() {
  return (
    <Page>
      <PageHero title="Curriculum vitae" subtitle="Education, projects and skills." />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <FadeUp>
            <aside className="bg-card rounded-xl p-8 shadow-card lg:sticky lg:top-24 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
                <p className="text-primary font-medium">{profile.role}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" asChild><a href={cvAsset.url} download="Yattib-Tumaini-CV.pdf" target="_blank" rel="noreferrer"><FileDown className="h-4 w-4 mr-1" /> Save as PDF</a></Button>
                <Button size="sm" variant="outline" asChild><Link to="/contact">Get in touch</Link></Button>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2"><Mail className="h-4 w-4 text-primary" /><a href={`mailto:${profile.email}`} className="hover:text-primary">{profile.email}</a></li>
                <li className="flex gap-2"><Phone className="h-4 w-4 text-primary" /><a href={profile.phoneHref} className="hover:text-primary">{profile.phone}</a></li>
                <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary" />{profile.location}</li>
                <li className="flex gap-2"><Github className="h-4 w-4 text-primary" /><a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary">GitHub</a></li>
                <li className="flex gap-2"><Instagram className="h-4 w-4 text-primary" /><a href={profile.instagram} target="_blank" rel="noreferrer" className="hover:text-primary">{profile.instagramHandle}</a></li>
                <li className="flex gap-2"><Linkedin className="h-4 w-4 text-primary" /><a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn</a></li>
              </ul>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Languages</h3>
                {profile.languages.map((l) => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
              </div>
            </aside>
          </FadeUp>
          <FadeUp delay={0.1} className="lg:col-span-2">
            <div className="bg-card rounded-xl p-8 lg:p-10 shadow-card space-y-10">
              <div>
                <Heading>Profile</Heading>
                <p className="text-muted-foreground leading-relaxed">Front-end developer and graphic designer based in Nairobi, currently completing a Diploma in Computer Science. I build responsive, accessible websites with a focus on visual quality and usability. My experience includes front-end practice projects and client campaign design during an internship at RichlyRich Limited. Outside development, I practise photography and have a strong interest in videography and sound engineering.</p>
              </div>
              <div>
                <Heading>Experience</Heading>
                <h3 className="font-semibold text-foreground">{experience.company}</h3>
                <p className="text-sm text-primary mt-1">{experience.role}</p>
                <p className="text-sm text-muted-foreground font-mono-data mt-1">{experience.dates}</p>
                <p className="text-sm text-muted-foreground mt-3">{experience.description}</p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground mt-3">{experience.achievements.map((text) => <li key={text}>{text}</li>)}</ul>
              </div>
              <div>
                <Heading>Projects</Heading>
                <div className="space-y-5">
                  {projects.map((p) => (
                    <div key={p.name}>
                      <a href={p.url} target="_blank" rel="noreferrer" className="font-semibold text-foreground hover:text-primary inline-flex items-center gap-1">{p.name} <ExternalLink className="h-3 w-3" /></a>
                       <p className="text-xs text-primary font-mono-data mt-0.5">{p.type} – {p.stack.join(", ")}</p>
                       <p className="text-xs text-muted-foreground mt-1">{p.isPractice ? practiceNote : "Personal portfolio — this website."}</p>
                      <p className="text-sm text-muted-foreground mt-1">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Heading>Education</Heading>
                <p className="font-semibold text-foreground">{education.title}</p>
                <p className="text-sm text-muted-foreground">{education.school} – <span className="font-mono-data">{education.years}</span></p>
                <p className="text-sm text-muted-foreground mt-1">Coursework: {education.coursework}</p>
              </div>
              <div>
                <Heading>Skills</Heading>
                <dl className="grid sm:grid-cols-2 gap-4">
                  {skills.map((s) => (
                    <div key={s.title}><dt className="font-semibold text-foreground">{s.title}</dt><dd className="text-sm text-muted-foreground">{s.items}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </Page>
  );
}
