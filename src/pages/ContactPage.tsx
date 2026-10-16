import { FormEvent, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero } from "@/components/PageBits";
import { profile } from "@/data/site";

const needs = ["Not sure yet", "Website", "Web application", "Dashboard", "Graphic design", "Photography", "Something else"];
const budgets = ["Prefer to discuss", "Under $500", "$500 – $1,500", "$1,500 – $5,000", "Over $5,000"];
const steps = [
  { title: "You tell me what you need", text: "The goal, who it's for, and any deadline." },
  { title: "I reply with questions and an estimate", text: "Usually within 1–2 business days." },
  { title: "We build in stages", text: "You see working progress along the way and can give feedback before launch." },
];
const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", need: needs[0], budget: budgets[0], message: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nNeed: ${form.need}\nBudget: ${form.budget}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Page>
      <PageHero title="Contact" subtitle="Tell me about your project or opportunity." />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <FadeUp className="lg:col-span-2">
            <form onSubmit={submit} className="bg-card rounded-xl p-8 lg:p-10 shadow-card space-y-5">
              <h2 className="text-2xl font-bold text-foreground">Send a message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2"><Label htmlFor="name">Your name</Label><Input id="name" required value={form.name} onChange={set("name")} /></div>
                <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" required value={form.email} onChange={set("email")} /></div>
                <div className="space-y-2"><Label htmlFor="need">What do you need? (optional)</Label>
                  <select id="need" className={selectClass} value={form.need} onChange={set("need")}>{needs.map((n) => <option key={n}>{n}</option>)}</select></div>
                <div className="space-y-2"><Label htmlFor="budget">Budget (optional)</Label>
                  <select id="budget" className={selectClass} value={form.budget} onChange={set("budget")}>{budgets.map((n) => <option key={n}>{n}</option>)}</select></div>
              </div>
              <div className="space-y-2"><Label htmlFor="message">Message</Label><Textarea id="message" rows={6} required value={form.message} onChange={set("message")} /></div>
              <Button type="submit" size="lg">Send message</Button>
            </form>
          </FadeUp>
          <FadeUp delay={0.1} className="space-y-6">
            <div className="bg-card rounded-xl p-8 shadow-card">
              <h3 className="text-lg font-bold text-foreground mb-4">Details</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2"><Mail className="h-4 w-4 text-primary" /><a href={`mailto:${profile.email}`} className="hover:text-primary">{profile.email}</a></li>
                <li className="flex gap-2"><Phone className="h-4 w-4 text-primary" /><a href={profile.phoneHref} className="hover:text-primary">{profile.phone}</a></li>
                <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary" />{profile.location}</li>
                <li className="flex gap-2"><Github className="h-4 w-4 text-primary" /><a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary">GitHub</a></li>
                <li className="flex gap-2"><Instagram className="h-4 w-4 text-primary" /><a href={profile.instagram} target="_blank" rel="noreferrer" className="hover:text-primary">{profile.instagramHandle}</a></li>
                <li className="flex gap-2"><Linkedin className="h-4 w-4 text-primary" /><a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn</a></li>
              </ul>
            </div>
            <div className="bg-featured rounded-xl p-8 border border-primary/20">
              <h3 className="text-lg font-bold text-foreground mb-2">Availability</h3>
              <p className="text-sm font-medium text-primary flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Available for new projects</p>
              <p className="text-sm text-muted-foreground mt-1">I reply within 1–2 business days.</p>
            </div>
            <div className="bg-card rounded-xl p-8 shadow-card">
              <h3 className="text-lg font-bold text-foreground mb-4">How a project works</h3>
              <ol className="space-y-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="h-7 w-7 shrink-0 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center font-mono-data">{i + 1}</span>
                    <div><p className="font-medium text-foreground text-sm">{s.title}</p><p className="text-sm text-muted-foreground">{s.text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </FadeUp>
        </div>
      </section>
    </Page>
  );
}
