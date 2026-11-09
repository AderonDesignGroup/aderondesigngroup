import { WHATSAPP_HREF } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button. Sits bottom-right; pages reserve bottom padding via the footer. */
export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ADERON Design Group on WhatsApp"
      className="group fixed bottom-4 right-4 z-30 flex h-14 items-center gap-2 rounded-full bg-whatsapp pl-4 pr-4 text-whatsapp-foreground shadow-lift transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:pr-5"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
