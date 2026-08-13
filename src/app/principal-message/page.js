import { UserRound } from "lucide-react";
import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import { leadership } from "@/data/leadershipData";

export const metadata = {
  title: "Principal's Message",
  description:
    "A message from the Principal of ICM Jubilee English Medium School, Hanuman Junction.",
};

export default function PrincipalMessagePage() {
  const principal = leadership.find((l) => l.role === "Principal");

  return (
    <>
      <PageHero eyebrow="From the Principal" title="Principal's Message" />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page grid lg:grid-cols-[0.85fr_1.3fr] gap-14 items-start">
          <div>
            <div className="aspect-[4/5] rounded-md bg-navy-50 border border-paper-line flex items-center justify-center">
              <UserRound size={64} className="text-navy-900/20" />
            </div>
            <p className="text-center text-xs text-ink-300 mt-3">
              Space reserved for the principal&apos;s photograph
            </p>
          </div>

          <div>
            <p className="font-display text-2xl sm:text-3xl text-navy-950 leading-snug">
              &ldquo;{principal.message}&rdquo;
            </p>
            <div className="mt-10 pt-6 border-t border-paper-line">
              <p className="font-semibold text-navy-950">{principal.name}</p>
              <p className="text-sm text-ink-500">
                {principal.role} · {principal.qualification}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
