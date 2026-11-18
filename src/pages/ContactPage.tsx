import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  MessageCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionWrappers";
import { Page, PageHero } from "@/components/PageBits";
import { profile } from "@/data/site";
import { WorkWithMeModal } from "@/pages/Form";

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/254116608948?text=${encodeURIComponent(
    "Hi Yattib, I came across your portfolio and would like to get in touch with you.",
  )}`;

  return (
    <Page>
      <PageHero
        title="Contact"
        subtitle="Reach out for web projects, design campaigns, photography, or direct enquiries."
      />

      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Quick Info Bar */}
          <FadeUp className="mb-10 bg-card border border-border rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-card">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span>I reply as soon as possible</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span>Available for new projects</span>
              </div>
            </div>

            {/* Launch Modal CTA */}
            <WorkWithMeModal
              trigger={
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Sparkles className="h-4 w-4" />
                  Work with me
                </Button>
              }
            />
          </FadeUp>

          {/* Section Heading */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Who to contact
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Select the appropriate channel based on your enquiry.
            </p>
          </div>

          {/* Directory Cards Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: General Enquiries */}
            <StaggerItem>
              <div className="bg-card border border-border rounded-xl p-6 sm:p-7 h-full flex flex-col justify-between shadow-card hover:border-primary/50 transition-colors">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    General Enquiries
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    For project collaborations, service estimates, design
                    consultations, or general questions.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/60">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Email directly
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-primary hover:underline break-all">
                    {profile.email}
                  </a>
                </div>
              </div>
            </StaggerItem>

            {/* Card 2: Direct / Urgent Enquiries */}
            <StaggerItem>
              <div className="bg-card border border-border rounded-xl p-6 sm:p-7 h-full flex flex-col justify-between shadow-card hover:border-primary/50 transition-colors">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mb-4">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    Direct / Urgent
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    For fast responses, time-sensitive briefs, or quick
                    conversations via call or WhatsApp.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/60 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Direct line
                    </p>
                    <a
                      href={profile.phoneHref}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-primary" />
                      {profile.phone}
                    </a>
                  </div>
                  <div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#25D366] hover:underline">
                      <MessageCircle className="h-3.5 w-3.5" />
                      Open WhatsApp chat
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Card 3: Social & Connect */}
            <StaggerItem>
              <div className="bg-card border border-border rounded-xl p-6 sm:p-7 h-full flex flex-col justify-between shadow-card hover:border-primary/50 transition-colors">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-secondary text-foreground flex items-center justify-center mb-4">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    Social & Connect
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    Follow ongoing design updates, photography pieces, and code
                    repositories across social platforms.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/60 space-y-2.5">
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Instagram className="h-4 w-4" />
                    <span>Instagram ({profile.instagramHandle})</span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </Page>
  );
}
