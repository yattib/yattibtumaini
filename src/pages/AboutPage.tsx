import { Link } from "react-router-dom";
import { MapPin, GraduationCap, Languages, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { education, profile } from "@/data/site";

export default function AboutPage() {
  return (
    <Page>
      <PageHero title="About" subtitle="Front-end developer and graphic designer, shaped by a photographer's eye." />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <FadeUp className="lg:col-span-2">
            <div className="bg-card rounded-xl p-8 lg:p-10 shadow-card space-y-4 text-muted-foreground leading-relaxed">
              <h2 className="text-2xl font-bold text-foreground">Yattib Tumaini</h2>
              <p>I'm a front-end developer and graphic designer based in Nairobi. I build websites that are fast, accessible and visually considered — interfaces where layout, typography and imagery work together to communicate clearly.</p>
              <p>My development work centres on HTML, CSS and JavaScript, with an emphasis on responsive layouts, clean structure and attention to detail. My internship practice projects include Estate Masters, its companion dashboard and FreeDrop. These are front-end concepts, not the actual companies' official websites.</p>
              <p>From September 2025 to February 2026, I worked with RichlyRich Limited, a marketing agency. During this internship I designed campaign posters for Mwewe Cleaning & Fumigation Services, PinPoint Hygiene Services Ltd and Trinitas International School.</p>
              <p>Design runs alongside the code. I create brand visuals, layouts and social media assets, and I practise photography — a discipline that continually sharpens my sense of light, composition and storytelling. I'm also deeply interested in media production, particularly videography and sound engineering.</p>
              <p>I'm completing a Diploma in Computer Science at The East African University, and I'm open to freelance projects and collaborations.</p>
              <div className="flex flex-wrap gap-3 pt-4">
                <Button asChild><Link to="/projects">View my work</Link></Button>
                <Button variant="outline" asChild><Link to="/projects#design">Design & photography</Link></Button>
                <Button variant="outline" asChild><Link to="/cv">View CV</Link></Button>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="bg-featured rounded-xl p-8 border border-primary/20 space-y-6">
              <h3 className="text-lg font-bold text-foreground">At a glance</h3>
              <div className="flex gap-3"><MapPin className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Based in</p><p className="text-foreground font-medium">{profile.location}</p></div></div>
              <div className="flex gap-3"><GraduationCap className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Studying</p><p className="text-foreground font-medium">{education.title}, The East African University ({education.years})</p></div></div>
              <div className="flex gap-3"><Camera className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Creative interests</p><p className="text-foreground font-medium">Photography, videography, sound engineering</p></div></div>
              <div className="flex gap-3"><Languages className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Languages</p>{profile.languages.map((l) => <p key={l} className="text-foreground font-medium">{l}</p>)}</div></div>
            </div>
          </FadeUp>
        </div>
      </section>
      <ContactCta />
    </Page>
  );
}
