import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FadeUp } from "@/components/MotionWrappers";
import { Page, PageHero } from "@/components/PageBits";
import { profile } from "@/data/site";
import { needs, budgets, enquiryErrors, enquiryMailto, type EnquiryErrors } from "@/data/contact";

const steps = [
  { title: "You tell me what you need", text: "The goal, who it's for, and any deadline." },
  { title: "I reply with questions and an estimate", text: "I reply as soon as possible" },
  { title: "We build in stages", text: "You see working progress along the way and can give feedback before launch." },
];
const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", need: "", budget: budgets[0], message: "" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = enquiryErrors(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setSending(true);
    window.location.href = enquiryMailto(form, profile.email);
    setTimeout(() => navigate("/thank-you"), 800);
  };

  return (
    <Page>
      <PageHero title="Contact" subtitle="Tell me about your project or opportunity." />
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <FadeUp className="lg:col-span-2">
            <form noValidate onSubmit={submit} className="bg-card rounded-xl p-8 lg:p-10 shadow-card space-y-5">
              <h2 className="text-2xl font-bold text-foreground">Send a message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2"><Label htmlFor="name">Your name</Label><Input id="name" required aria-invalid={!!errors.name} aria-describedby="name-err" className={errors.name ? "border-destructive" : ""} value={form.name} onChange={set("name")} />{errors.name && <p id="name-err" className="text-sm text-destructive">{errors.name}</p>}</div>
                <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" required aria-invalid={!!errors.email} aria-describedby="email-err" className={errors.email ? "border-destructive" : ""} value={form.email} onChange={set("email")} />{errors.email && <p id="email-err" className="text-sm text-destructive">{errors.email}</p>}</div>
                <div className="space-y-2"><Label htmlFor="need">What do you need?</Label>
                  <select id="need" required className={selectClass} value={form.need} onChange={set("need")}><option value="" disabled>Select a service</option>{needs.map((n) => <option key={n}>{n}</option>)}</select>{errors.need && <p className="text-sm text-destructive">{errors.need}</p>}</div>
                <div className="space-y-2"><Label htmlFor="budget">Budget (optional)</Label>
                  <select id="budget" className={selectClass} value={form.budget} onChange={set("budget")}>{budgets.map((n) => <option key={n}>{n}</option>)}</select></div>
              </div>
              <div className="space-y-2"><Label htmlFor="message">Message</Label><Textarea id="message" rows={6} required aria-invalid={!!errors.message} className={errors.message ? "border-destructive" : ""} value={form.message} onChange={set("message")} />{errors.message && <p className="text-sm text-destructive">{errors.message}</p>}</div>
              <Button type="submit" size="lg" disabled={sending}>{sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Opening your email…</> : "Send message"}</Button>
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
               <p className="text-sm text-muted-foreground mt-1">I reply as soon as possible</p>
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
