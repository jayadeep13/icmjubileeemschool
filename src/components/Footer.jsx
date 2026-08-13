import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { schoolData } from "@/data/schoolData";
import { footerLinks } from "@/data/navData";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <span className="bg-white rounded-full p-1 shrink-0 shadow-[0_2px_10px_rgba(0,0,0,0.25)] ring-1 ring-white/40">
                <Image
                  src="/logo.png"
                  alt={`${schoolData.name} logo`}
                  width={64}
                  height={64}
                  className="h-14 w-14 rounded-full object-contain"
                />
              </span>
              <span className="font-display text-white text-lg font-semibold leading-tight">
                ICM Jubilee
                <span className="block text-[11px] tracking-[0.14em] uppercase text-white/50 font-sans font-normal">
                  English Medium School
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              An English-medium school in Hanuman Junction guided by the
              philosophy of Love, Care and Serve — nurturing children from
              Nursery to 7th Class.
            </p>
          </div>

          <div>
            <h3 className="text-white font-display text-base font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-gold-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display text-base font-semibold mb-4">
              School
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.school.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-gold-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display text-base font-semibold mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-gold-400 mt-0.5 shrink-0" />
                <span>{schoolData.address.full}</span>
              </li>
              {schoolData.contact.phones.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <Phone size={16} className="text-gold-400 shrink-0" />
                  <a href={`tel:${p}`} className="hover:text-gold-400">
                    {p}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-gold-400 shrink-0" />
                <a
                  href={`mailto:${schoolData.contact.email}`}
                  className="hover:text-gold-400 break-all"
                >
                  {schoolData.contact.email}
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3 mt-5">
              <a
                href={schoolData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-9 w-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-gold-400 transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={schoolData.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-9 w-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-gold-400 transition-colors"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={schoolData.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="h-9 w-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:text-gold-400 transition-colors"
              >
                <YoutubeIcon size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col sm:grid sm:grid-cols-3 items-center gap-3 text-xs text-white/50">
          <p className="sm:justify-self-start">
            © {new Date().getFullYear()} {schoolData.name}. All Rights
            Reserved.
          </p>
          <p className="flex items-center gap-2 sm:justify-self-center">
            Designed &amp; Developed By{" "}
            <a
              href="https://www.pandjtechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/70 font-medium hover:text-gold-400 transition-colors"
            >
              <Image
                src="/p&jlogo.png"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px] rounded-full object-cover"
              />
              P &amp; J Technologies
            </a>
          </p>
          <div className="flex items-center gap-5 sm:justify-self-end">
            <Link href="/privacy-policy" className="hover:text-gold-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-400">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
