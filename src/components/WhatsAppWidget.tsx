import { useState } from "react";
import { MessageCircle, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage = encodeURIComponent(
    "Hi Yattib, I came across your portfolio and would like to discuss a project with you.",
  );
  const whatsappUrl = `https://wa.me/254116608948?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      {/* Confirmation Popover Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-72 sm:w-80 bg-card border border-border rounded-xl shadow-xl p-4 text-foreground">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#25D366] animate-pulse" />
                <h4 className="text-sm font-semibold">Chat with Yattib</h4>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
                className="text-muted-foreground hover:text-foreground p-1 rounded-md transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Have a question or project brief? Connect directly with me on
              WhatsApp. I typically reply as soon as possible.
            </p>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="w-1/3 text-xs"
                onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-2/3 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium text-xs transition-colors shadow-sm">
                <span>Continue</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Chat on WhatsApp"
        className="h-13 w-13 p-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center hover:scale-105 active:scale-95">
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}
