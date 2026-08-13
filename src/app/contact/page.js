import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { schoolData } from "@/data/schoolData";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact ICM Jubilee English Medium School, Hanuman Junction, Bapulapadu Mandal, Krishna District, Andhra Pradesh.",
};

export default function ContactPage() {
  const waHref = `https://wa.me/${schoolData.contact.whatsappNumber}?text=${encodeURIComponent(
    schoolData.contact.whatsappMessage
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description="We would love to hear from you. Reach out with any questions about admissions or school life."
        image="/contacthero.png"
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:items-stretch">
          <Reveal className="h-full">
          <div className="relative flex flex-col justify-between h-full bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-8 sm:p-10 overflow-hidden">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

            <div>
              <p className="eyebrow text-green-700 mb-2">School Details</p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-navy-950 leading-snug">
                {schoolData.name}
              </h2>

              <ul className="mt-7 space-y-3.5">
                <li className="flex items-start gap-3.5 pb-3.5 border-b border-paper-line/70">
                  <span className="h-9 w-9 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-green-700" />
                  </span>
                  <span className="text-sm text-ink-700 leading-relaxed pt-1.5">
                    {schoolData.address.line1}
                    <br />
                    {schoolData.address.line2}
                    <br />
                    {schoolData.address.line3}
                  </span>
                </li>
                {schoolData.contact.phones.map((p) => (
                  <li key={p} className="flex items-center gap-3.5 pb-3.5 border-b border-paper-line/70">
                    <span className="h-9 w-9 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                      <Phone size={15} className="text-green-700" />
                    </span>
                    <a
                      href={`tel:${p}`}
                      className="text-sm text-ink-700 font-medium hover:text-navy-900 transition-colors"
                    >
                      {p}
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-3.5">
                  <span className="h-9 w-9 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-green-700" />
                  </span>
                  <a
                    href={`mailto:${schoolData.contact.email}`}
                    className="text-sm text-ink-700 font-medium hover:text-navy-900 transition-colors break-all"
                  >
                    {schoolData.contact.email}
                  </a>
                </li>
              </ul>

              <div className="flex items-center gap-3 mt-6">
                <a
                  href={schoolData.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="h-9 w-9 rounded-full bg-green-50 text-green-700 flex items-center justify-center hover:bg-navy-900 hover:text-white transition-colors"
                >
                  <InstagramIcon size={16} />
                </a>
                <a
                  href={schoolData.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="h-9 w-9 rounded-full bg-green-50 text-green-700 flex items-center justify-center hover:bg-navy-900 hover:text-white transition-colors"
                >
                  <FacebookIcon size={16} />
                </a>
                <a
                  href={schoolData.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="h-9 w-9 rounded-full bg-green-50 text-green-700 flex items-center justify-center hover:bg-navy-900 hover:text-white transition-colors"
                >
                  <YoutubeIcon size={16} />
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={`tel:${schoolData.contact.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-sm bg-navy-900 text-white px-5 py-3 text-sm font-semibold shadow-[0_2px_8px_rgba(16,28,71,0.18)] hover:bg-navy-800 hover:shadow-[0_4px_14px_rgba(16,28,71,0.24)] transition-all"
              >
                <Phone size={15} /> Call Now
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-green-700 text-green-700 px-5 py-3 text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </div>
          </Reveal>

          <Reveal className="h-full" delay={120}>
          <div className="relative flex flex-col h-full bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-8 sm:p-10 overflow-hidden">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-navy-900 via-navy-700 to-navy-900" />

            <div className="flex items-center gap-3.5 mb-1">
              <span className="h-9 w-9 rounded-full bg-navy-50 flex items-center justify-center shrink-0">
                <MessageCircle size={16} className="text-navy-900" />
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-navy-950">
                Send a Message
              </h2>
            </div>
            <p className="text-sm text-ink-500 mb-8">
              Fields marked <span className="text-maroon-600">*</span> are
              required.
            </p>
            <ContactForm />
          </div>
          </Reveal>
        </div>

        <Reveal delay={220}>
        <div className="container-page mt-14">
          <div className="rounded-md overflow-hidden border border-paper-line h-96">
            <iframe
              title="School location map"
              src={schoolData.mapsEmbedSrc}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={schoolData.mapsLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-navy-900 link-underline"
          >
            Open in Google Maps
          </a>
        </div>
        </Reveal>
      </section>
    </>
  );
}
