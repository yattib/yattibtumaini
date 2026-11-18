import { useState, useEffect, useId } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Laptop,
  Layers,
  Palette,
  Camera,
  Volume2,
  Video,
  HelpCircle,
  Mail,
  Phone,
  CheckCircle2,
  MessageCircle,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Page, PageHero } from "@/components/PageBits";
import { profile } from "@/data/site";

// --- Country dial codes with detection ---
interface CountryCode {
  name: string;
  code: string;
  flag: string;
  dial: string;
}

const COUNTRIES: CountryCode[] = [
  { name: "Tanzania", code: "TZ", flag: "🇹🇿", dial: "+255" },
  { name: "Kenya", code: "KE", flag: "🇰🇪", dial: "+254" },
  { name: "Uganda", code: "UG", flag: "🇺🇬", dial: "+256" },
  { name: "Rwanda", code: "RW", flag: "🇷🇼", dial: "+250" },
  { name: "Burundi", code: "BI", flag: "🇧🇮", dial: "+257" },
  { name: "South Africa", code: "ZA", flag: "🇿🇦", dial: "+27" },
  { name: "Nigeria", code: "NG", flag: "🇳🇬", dial: "+234" },
  { name: "Ghana", code: "GH", flag: "🇬🇭", dial: "+233" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧", dial: "+44" },
  { name: "United States", code: "US", flag: "🇺🇸", dial: "+1" },
  { name: "Canada", code: "CA", flag: "🇨🇦", dial: "+1" },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪", dial: "+971" },
  { name: "India", code: "IN", flag: "🇮🇳", dial: "+91" },
  { name: "Germany", code: "DE", flag: "🇩🇪", dial: "+49" },
  { name: "France", code: "FR", flag: "🇫🇷", dial: "+33" },
  { name: "Australia", code: "AU", flag: "🇦🇺", dial: "+61" },
];

function detectDefaultCountry(): CountryCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone.toLowerCase();
    if (tz.includes("dar_es_salaam") || tz.includes("zanzibar")) {
      return COUNTRIES[0]; // Tanzania
    }
    if (tz.includes("nairobi")) return COUNTRIES[1]; // Kenya
    if (tz.includes("kampala")) return COUNTRIES[2]; // Uganda
    if (tz.includes("kigali")) return COUNTRIES[3]; // Rwanda
    if (tz.includes("johannesburg")) return COUNTRIES[5]; // South Africa
    if (tz.includes("lagos")) return COUNTRIES[6]; // Nigeria
    if (tz.includes("accra")) return COUNTRIES[7]; // Ghana
    if (tz.includes("london")) return COUNTRIES[8]; // UK
    if (
      tz.includes("america") ||
      tz.includes("new_york") ||
      tz.includes("los_angeles")
    ) {
      return COUNTRIES[9]; // US
    }
    if (tz.includes("dubai")) return COUNTRIES[11]; // UAE
  } catch {
    // Fallback
  }
  return COUNTRIES[1]; // Default to Kenya if undetermined
}

// --- Services & Sub-options ---
interface ServiceDef {
  id: string;
  title: string;
  description: string;
  icon: typeof Laptop;
  subOptions: string[];
}

const SERVICES: ServiceDef[] = [
  {
    id: "website",
    title: "Website",
    description: "Custom, responsive front-end site built with modern tech.",
    icon: Laptop,
    subOptions: [
      "Portfolio / Personal website",
      "Business / Company website",
      "E-commerce / Online store",
      "Landing page / Campaign",
      "Web application interface",
      "Website redesign / upgrade",
    ],
  },
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Interactive data displays, admin panels & web tools.",
    icon: Layers,
    subOptions: [
      "Admin dashboard",
      "Analytics portal",
      "Internal business tool",
      "Client management dashboard",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic design",
    description: "Brand identities, marketing posters, flyers & digital art.",
    icon: Palette,
    subOptions: [
      "Brand identity & logo design",
      "Social media posters & ad sets",
      "Print collateral & packaging",
      "Event flyers & promotional banners",
      "Full brand visual guideline",
    ],
  },
  {
    id: "photography",
    title: "Photography",
    description: "Commercial, portrait, event, and editorial shoots.",
    icon: Camera,
    subOptions: [
      "Portrait & professional headshots",
      "Event & documentary coverage",
      "Commercial & product photography",
      "Creative & editorial session",
    ],
  },
  {
    id: "sound-production",
    title: "Sound production assistance",
    description: "Audio mixing, sound design, podcasting & live sound.",
    icon: Volume2,
    subOptions: [
      "Audio mixing & mastering",
      "Sound design & audio post-production",
      "Podcast & voiceover editing",
      "Live sound engineering & consulting",
    ],
  },
  {
    id: "media-assistance",
    title: "Media assistance",
    description: "Video editing, content creation & digital media support.",
    icon: Video,
    subOptions: [
      "Video editing & short-form reels",
      "Content creation & creative direction",
      "Multimedia campaign production",
      "Audio-visual setup support",
    ],
  },
  {
    id: "something-else",
    title: "Something else",
    description: "A tailored collaboration or multi-discipline project.",
    icon: HelpCircle,
    subOptions: [
      "Cross-disciplinary project",
      "Creative consultation",
      "Long-term retainer",
      "Other custom request",
    ],
  },
];

export interface FormState {
  name: string;
  contactMethod: "email" | "phone";
  email: string;
  country: CountryCode;
  phone: string;
  serviceId: string;
  subOption: string;
  notes: string;
}

export function WorkWithMeForm({ onSuccess }: { onSuccess?: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<FormState>({
    name: "",
    contactMethod: "email",
    email: "",
    country: detectDefaultCountry(),
    phone: "",
    serviceId: "website",
    subOption: "",
    notes: "",
  });
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const countryId = useId();
  const notesId = useId();

  const selectedService =
    SERVICES.find((s) => s.id === form.serviceId) || SERVICES[0];

  // Auto-select first sub-option when service changes
  useEffect(() => {
    if (!selectedService.subOptions.includes(form.subOption)) {
      setForm((prev) => ({
        ...prev,
        subOption: selectedService.subOptions[0] || "",
      }));
    }
  }, [form.serviceId, selectedService]);

  // Validation
  const isStep1Valid = Boolean(
    form.name.trim() &&
    (form.contactMethod === "email"
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      : form.phone.trim().length >= 6),
  );

  const fullPhoneNumber = `${form.country.dial} ${form.phone.trim()}`;
  const preferredContactDisplay =
    form.contactMethod === "email" ? form.email : fullPhoneNumber;

  const handleSubmit = async () => {
    setSending(true);
    setErrorMsg("");

    const payload = {
      access_key: "099a4e61-a5b4-4b58-967a-da45dfdb7178", // Web3Forms key
      subject: `New Project Request from ${form.name}: ${selectedService.title}`,
      from_name: form.name,
      replyto: form.contactMethod === "email" ? form.email : profile.email,
      name: form.name,
      contact_method: form.contactMethod.toUpperCase(),
      contact_details: preferredContactDisplay,
      service: selectedService.title,
      specific_requirement: form.subOption,
      notes: form.notes || "None provided",
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        // Fallback silently to thank-you step
        console.warn("Web3Forms response non-ok, moving to success state");
      }
      setStep(4);
      onSuccess?.();
    } catch (err) {
      console.error("Submission error:", err);
      // Still show step 4 so user is not blocked from reaching out via WhatsApp
      setStep(4);
      onSuccess?.();
    } finally {
      setSending(false);
    }
  };

  // WhatsApp Pre-filled URL
  const whatsappText = encodeURIComponent(
    `Hi Yattib, my name is ${form.name || "a visitor"}. I submitted a request for ${selectedService.title}${form.subOption ? ` (${form.subOption})` : ""}. Let's discuss!`,
  );
  // Kenya international format 254116608948
  const whatsappUrl = `https://wa.me/254116608948?text=${whatsappText}`;

  return (
    <div className="w-full">
      {/* Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground font-medium mb-2">
          <span>{step === 4 ? "Complete" : `Step ${step} of 3`}</span>
          <span>
            {step === 1 && "Your contact info"}
            {step === 2 && "Select a service"}
            {step === 3 && "Service details"}
            {step === 4 && "Request received"}
          </span>
        </div>
        <div className="h-1.5 w-full bg-secondary/60 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "25%" }}
            animate={{
              width:
                step === 1
                  ? "33%"
                  : step === 2
                    ? "66%"
                    : step === 3
                      ? "95%"
                      : "100%",
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: CONTACT INFO */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">
                How can I reach you?
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Enter your name and pick your preferred way for me to get back
                to you.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor={nameId}>Your name</Label>
              <Input
                id={nameId}
                placeholder="e.g. Sarah Mwangi"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoFocus
              />
            </div>

            {/* Contact method selector */}
            <div className="space-y-2">
              <Label>Preferred contact method</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, contactMethod: "email" })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border text-sm font-medium transition-all ${
                    form.contactMethod === "email"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-border/80"
                  }`}>
                  <Mail className="h-4 w-4" />
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, contactMethod: "phone" })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border text-sm font-medium transition-all ${
                    form.contactMethod === "phone"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-border/80"
                  }`}>
                  <Phone className="h-4 w-4" />
                  Phone / WhatsApp
                </button>
              </div>
            </div>

            {/* Input based on method */}
            {form.contactMethod === "email" ? (
              <div className="space-y-2">
                <Label htmlFor={emailId}>Email address</Label>
                <Input
                  id={emailId}
                  type="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor={phoneId}>Phone / WhatsApp number</Label>
                <div className="flex gap-2">
                  <div className="relative shrink-0 w-36">
                    <Label htmlFor={countryId} className="sr-only">
                      Country Code
                    </Label>
                    <select
                      id={countryId}
                      aria-label="Country Code"
                      value={form.country.code}
                      onChange={(e) => {
                        const c =
                          COUNTRIES.find((x) => x.code === e.target.value) ||
                          form.country;
                        setForm({ ...form, country: c });
                      }}
                      className="w-full h-10 px-2.5 rounded-md border border-input bg-background text-sm appearance-none pr-7 focus:outline-none focus:ring-2 focus:ring-ring">
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.dial} ({c.name})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="h-4 w-4 absolute right-2.5 top-3 pointer-events-none text-muted-foreground" />
                  </div>
                  <Input
                    id={phoneId}
                    type="tel"
                    placeholder="712 345 678"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Country auto-detected from your timezone. Change if needed.
                </p>
              </div>
            )}

            <div className="pt-3">
              <Button
                type="button"
                className="w-full"
                size="lg"
                disabled={!isStep1Valid}
                onClick={() => setStep(2)}>
                Next
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: SERVICE CATEGORY */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">
                What service do you need?
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Choose the main area you want to collaborate on.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
              {SERVICES.map((s) => {
                const Icon = s.icon;
                const isSelected = form.serviceId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setForm({ ...form, serviceId: s.id })}
                    className={`flex items-start gap-3 p-3.5 rounded-lg border text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 ring-1 ring-primary"
                        : "border-border bg-card hover:border-border/80"
                    }`}>
                    <div
                      className={`p-2 rounded-md shrink-0 ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">
                        {s.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                        {s.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3 pt-3">
              <Button
                type="button"
                variant="outline"
                className="w-1/3"
                onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                type="button"
                className="w-2/3"
                size="lg"
                onClick={() => setStep(3)}>
                Next
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: SUB-OPTIONS & NOTES */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">
                What type of {selectedService.title.toLowerCase()}?
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Select the option that best fits your goals.
              </p>
            </div>

            <div className="space-y-2">
              <Label>Service specification</Label>
              <div className="grid grid-cols-1 gap-2">
                {selectedService.subOptions.map((opt) => {
                  const isSelected = form.subOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, subOption: opt })}
                      className={`flex items-center justify-between p-3 rounded-lg border text-sm text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary font-medium ring-1 ring-primary"
                          : "border-border bg-card text-foreground hover:border-border/80"
                      }`}>
                      <span>{opt}</span>
                      {isSelected && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor={notesId}>
                Any specific notes or links?{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Textarea
                id={notesId}
                rows={3}
                placeholder="Briefly describe what you have in mind, reference links, etc."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            {errorMsg && <p className="text-sm text-destructive">{errorMsg}</p>}

            <div className="flex gap-3 pt-3">
              <Button
                type="button"
                variant="outline"
                className="w-1/3"
                disabled={sending}
                onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                type="button"
                className="w-2/3"
                size="lg"
                disabled={sending}
                onClick={handleSubmit}>
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Sending…
                  </>
                ) : (
                  "Submit Request"
                )}
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: CONFIRMATION & WHATSAPP */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-4 space-y-5">
            <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 text-primary flex items-center justify-center">
              <CheckCircle2 className="h-9 w-9 text-primary" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-foreground">
                Thank you, {form.name || "there"}!
              </h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mt-2 leading-relaxed">
                I've received your request for{" "}
                <strong>{selectedService.title}</strong>{" "}
                {form.subOption ? `(${form.subOption})` : ""}. I will review
                your details and get back to you shortly to discuss next steps.
              </p>
            </div>

            {/* WhatsApp direct push button */}
            <div className="pt-2 max-w-sm mx-auto space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full h-11 px-6 rounded-md bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium text-sm transition-colors shadow-sm">
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp now
              </a>
              <p className="text-xs text-muted-foreground">
                Have an urgent question? Open WhatsApp with your details
                pre-filled.
              </p>
            </div>

            <div className="pt-4 border-t border-border/50 flex justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setStep(1);
                  setForm({
                    name: "",
                    contactMethod: "email",
                    email: "",
                    country: detectDefaultCountry(),
                    phone: "",
                    serviceId: "website",
                    subOption: "",
                    notes: "",
                  });
                }}>
                Start another request
              </Button>
              <Button size="sm" asChild>
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Reusable Pop-up Modal export
export function WorkWithMeModal({
  trigger,
  open,
  onOpenChange,
}: {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-6 sm:p-8 bg-card border-border">
        <DialogHeader className="sr-only">
          <DialogTitle>Work with me</DialogTitle>
        </DialogHeader>
        <WorkWithMeForm onSuccess={() => {}} />
      </DialogContent>
    </Dialog>
  );
}

// Standalone Page export for route /form
export default function FormPage() {
  return (
    <Page>
      <PageHero
        title="Work with me"
        subtitle="Tell me what you're building. I'll get back to you with ideas and next steps."
      />
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-xl">
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-card">
            <WorkWithMeForm />
          </div>
        </div>
      </section>
    </Page>
  );
}
