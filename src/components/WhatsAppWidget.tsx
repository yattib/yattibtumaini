import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function WhatsAppIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.71 14.81 12.14 15.86C14.16 16.73 14.57 16.56 15.01 16.52C15.45 16.48 16.44 15.93 16.65 15.35C16.85 14.77 16.85 14.28 16.79 14.17C16.73 14.07 16.57 14.01 16.32 13.88C16.08 13.76 14.87 13.17 14.64 13.09C14.42 13 14.25 12.96 14.09 13.21C13.92 13.45 13.45 14.01 13.31 14.17C13.17 14.34 13.02 14.36 12.78 14.24C12.53 14.11 11.74 13.85 10.8 13.01C10.07 12.36 9.58 11.56 9.44 11.31C9.3 11.07 9.42 10.93 9.55 10.81C9.66 10.7 9.8 10.51 9.92 10.37C10.05 10.22 10.09 10.12 10.17 9.96C10.25 9.79 10.21 9.65 10.15 9.53C10.09 9.4 9.62 8.24 9.42 7.77C9.22 7.31 9.03 7.37 8.88 7.36C8.75 7.35 8.6 7.33 8.53 7.33Z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  const defaultMessage = encodeURIComponent(
    "Hi Yattib, I came across your portfolio and would like to discuss a project with you.",
  );
  const whatsappUrl = `https://wa.me/254116608948?text=${defaultMessage}`;

  return (
    <aside aria-label="WhatsApp quick contact" className="fixed bottom-20 right-4 z-40 sm:bottom-6 sm:right-6">
      <Button
        type="button"
        onClick={() => setConfirmationOpen(true)}
        aria-label="Open WhatsApp contact confirmation"
        title="Contact Yattib on WhatsApp"
        className="h-16 w-16 rounded-full border-0 bg-[hsl(var(--whatsapp))] p-2 text-[hsl(var(--whatsapp-foreground))] shadow-lg transition-transform hover:bg-[hsl(var(--whatsapp-hover))] active:scale-95">
        <WhatsAppIcon className="!h-10 !w-10" />
      </Button>

      <Dialog open={confirmationOpen} onOpenChange={setConfirmationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Continue to WhatsApp?</DialogTitle>
            <DialogDescription>
              You’ll leave this site and open a WhatsApp conversation with Yattib.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmationOpen(false)}>
              Cancel
            </Button>
            <Button asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Continue to WhatsApp
              </a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </aside>
  );
}
