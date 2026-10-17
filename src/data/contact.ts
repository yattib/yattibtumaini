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