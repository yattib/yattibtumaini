import { Link } from "react-router-dom";
import { MapPin, GraduationCap, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero, ContactCta } from "@/components/PageBits";
import { education, profile } from "@/data/site";

export default function AboutPage() {
  return (
    <Page>
      <PageHero title="About" subtitle="Front-end developer and Computer Science student in Nairobi." />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <FadeUp className="lg:col-span-2">
            <div className="bg-card rounded-xl p-8 lg:p-10 shadow-card space-y-4 text-muted-foreground leading-relaxed">
              <h2 className="text-2xl font-bold text-foreground">Hi, I'm Yattib.</h2>
              <p>I study Computer Science at The East African University in Kitengela, and alongside my coursework I build and publish real websites. I like taking a project from an idea to something people can open in a browser.</p>
              <p>So far that includes Estate Masters, a real estate website with a matching admin dashboard, and FreeDrop, a portfolio site for an interior designer. Both were practice projects I built during an internship, for fictional companies, not production sites for real clients.</p>
              <p>Most of my work is on the front end with HTML, CSS and JavaScript. I can also build the back end and database side with PHP, Node.js, Python, MySQL and PostgreSQL when a project needs it.</p>
              <div className="flex flex-wrap gap-3 pt-4">
                <Button asChild><Link to="/cv">View my CV</Link></Button>
                <Button variant="outline" asChild><Link to="/contact">Get in touch</Link></Button>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="bg-featured rounded-xl p-8 border border-primary/20 space-y-6">
              <h3 className="text-lg font-bold text-foreground">At a glance</h3>
              <div className="flex gap-3"><MapPin className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Based in</p><p className="text-foreground font-medium">{profile.location}</p></div></div>
              <div className="flex gap-3"><GraduationCap className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Studying</p><p className="text-foreground font-medium">{education.title}, {education.school.split(",").slice(0, 2).join(",")} ({education.years})</p><p className="text-sm text-muted-foreground mt-1">Coursework: {education.coursework}</p></div></div>
              <div className="flex gap-3"><Languages className="h-5 w-5 text-primary shrink-0" /><div><p className="text-xs text-muted-foreground">Languages</p>{profile.languages.map((l) => <p key={l} className="text-foreground font-medium">{l}</p>)}</div></div>
            </div>
          </FadeUp>
        </div>
      </section>
      <ContactCta />
    </Page>
  );
}
