export const needs = ["Website", "Web application", "Dashboard", "Graphic design", "Photography", "Something else"];
export const budgets = ["Prefer to discuss", "Under $100", "$100 – $250", "$250 – $600", "$600+"];
export type ContactEnquiry = { name: string; email: string; need: string; budget: string; message: string };
export function isEnquiryValid(form: ContactEnquiry) {
  return Boolean(form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && needs.includes(form.need) && form.message.trim());
}
export function enquiryMailto(form: ContactEnquiry, recipient: string) {
  const body = `Name: ${form.name}\nEmail: ${form.email}\nNeed: ${form.need}\nBudget: ${form.budget}\n\n${form.message}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(`Project enquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`;
}
export type EnquiryErrors = Partial<Record<"name" | "email" | "need" | "message", string>>;
export function enquiryErrors(form: ContactEnquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!form.name.trim()) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address.";
  if (!needs.includes(form.need)) e.need = "Please choose what you need.";
  if (form.message.trim().length < 10) e.message = "Please describe your project (at least 10 characters).";
  return e;
}
