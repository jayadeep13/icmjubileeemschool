import { Phone } from "lucide-react";
import { schoolData } from "@/data/schoolData";

export default function WhatsAppButton() {
  const waHref = `https://wa.me/${schoolData.contact.whatsappNumber}?text=${encodeURIComponent(
    schoolData.contact.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={`tel:${schoolData.contact.phones[0]}`}
        aria-label="Call the school"
        className="sm:hidden flex items-center justify-center h-12 w-12 rounded-full bg-navy-900 text-white shadow-lg hover:bg-navy-800 transition-colors"
      >
        <Phone size={20} />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-95 transition-all"
      >
        <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
          <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.34.65 4.53 1.78 6.4L4 29l7.79-1.75A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.63 28 15S22.63 3 16.004 3Zm0 21.7c-1.98 0-3.83-.55-5.42-1.5l-.39-.23-4.62 1.04 1.02-4.5-.25-.4A9.63 9.63 0 0 1 6.3 15c0-5.36 4.36-9.7 9.7-9.7 5.36 0 9.7 4.35 9.7 9.7s-4.34 9.7-9.7 9.7Zm5.32-7.27c-.29-.15-1.71-.85-1.98-.94-.27-.1-.46-.15-.65.14-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.44-.86-.76-1.44-1.71-1.6-2-.17-.29-.02-.44.13-.59.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.15-.65-1.57-.9-2.15-.24-.57-.48-.49-.65-.5h-.56c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.42 0 1.43 1.02 2.81 1.16 3 .15.19 2 3.05 4.85 4.28.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.71-.7 1.95-1.37.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.34Z" />
        </svg>
      </a>
    </div>
  );
}
