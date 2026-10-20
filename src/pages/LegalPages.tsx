import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHero } from "@/components/PageBits";
import { profile } from "@/data/site";

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl space-y-6 text-muted-foreground leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-8">
        {children}
      </div>
    </section>
  );
}

export function PrivacyPage() {
  return (
    <Page>
      <PageHero title="Privacy policy" subtitle="Last updated October 2026" />
      <Prose>
        <p>This is a personal portfolio website. It collects as little information as possible.</p>
        <h2>What is collected</h2>
        <p>The contact form does not store anything on this website. It opens an email draft in your own email app, and you choose whether to send it. If you send it, your name, email address and message reach {profile.email}.</p>
        <h2>Cookies and local storage</h2>
        <p>Your browser stores your light/dark theme choice and your cookie notice answer. Anonymous visit statistics (page views, country, device type) may be collected to understand which work people look at. No advertising or cross-site trackers are used.</p>
        <h2>How your information is used</h2>
        <p>Enquiries are used only to reply to you. They are never sold or shared.</p>
        <h2>Your rights</h2>
        <p>You can ask for any email you sent to be deleted by writing to <a href={`mailto:${profile.email}`} className="text-primary">{profile.email}</a>.</p>
      </Prose>
    </Page>
  );
}

export function TermsPage() {
  return (
    <Page>
      <PageHero title="Terms of use" subtitle="Last updated October 2026" />
      <Prose>
        <h2>Content ownership</h2>
        <p>Photographs, designs and text on this site belong to Yattib Tumaini unless stated otherwise. Graphic design work was created for client brands through RichlyRich Limited, and those brands keep the rights to their names and logos.</p>
        <h2>Use of the work</h2>
        <p>You may view and share links to this site. Please don't copy, resell or reuse images without written permission.</p>
        <h2>Practice projects</h2>
        <p>Some website projects are practice concepts and are not the official sites of the companies they reference.</p>
        <h2>No guarantees</h2>
        <p>Information here is provided as is. Prices and availability are discussed and agreed directly before any project starts.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${profile.email}`} className="text-primary">{profile.email}</a>.</p>
      </Prose>
    </Page>
  );
}

export function ThankYouPage() {
  return (
    <Page>
      <section className="bg-hero min-h-[70vh] flex items-center">
        <div className="container mx-auto px-4 text-center">
          <CheckCircle2 className="h-14 w-14 text-primary mx-auto mb-6" />
          <h1 className="text-3xl lg:text-5xl font-extrabold text-primary-foreground tracking-tighter mb-4">Thank you</h1>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Your email draft has opened in your email app. Press send there and I'll reply as soon as possible. If nothing opened, email me directly at {profile.email}.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" asChild><Link to="/projects">Browse my work</Link></Button>
            <Button variant="hero-outline" size="lg" asChild><Link to="/photography">View photography</Link></Button>
          </div>
        </div>
      </section>
    </Page>
  );
}
