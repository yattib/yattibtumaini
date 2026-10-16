import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { profile } from "@/data/site";

export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      {children}
    </motion.div>
  );
}

export function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="bg-hero py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl lg:text-5xl font-extrabold text-primary-foreground tracking-tighter max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-primary-foreground/75 max-w-2xl leading-relaxed">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <FadeUp>
          <div className="bg-cta rounded-2xl p-10 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">Have a project in mind?</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Send me what you need and a rough timeline. I usually reply within 1–2 business days.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">Send a message <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href={`mailto:${profile.email}`}><Mail className="mr-2 h-4 w-4" /> Email me</a>
              </Button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
