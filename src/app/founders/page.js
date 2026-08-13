import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import SectionHeading from "@/components/SectionHeading";
import FounderProfile from "@/components/FounderProfile";
import Reveal from "@/components/Reveal";
import { leadership, institutionFounders } from "@/data/leadershipData";

export const metadata = {
  title: "Founders & Leadership",
  description:
    "Meet the founders and leadership of ICM Jubilee English Medium School, Hanuman Junction.",
};

export default function FoundersPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Leadership That Inspires"
        description="The people guiding ICM Jubilee English Medium School's commitment to Love, Care and Serve."
        marqueeImages={institutionFounders.map((person) => person.photo)}
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our Legacy"
              title="The Founders Who Shaped Our Mission"
              description="ICM Jubilee English Medium School stands on a foundation of faith and service built by the leaders of the India Christian Mission across more than a century."
            />
          </Reveal>

          <div className="mt-14 space-y-20">
            {institutionFounders.map((person) => (
              <FounderProfile key={person.name} {...person} />
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-20 max-w-2xl mx-auto text-center">
              <div className="sunray-divider mb-10" />
              <p className="font-display text-xl sm:text-2xl text-navy-950 leading-snug">
                &ldquo;A founder never truly asks to be remembered — only that
                the work goes on.&rdquo;
              </p>
              <p className="mt-4 text-sm text-ink-500 leading-relaxed">
                Every classroom at ICM Jubilee is our way of carrying that
                work forward — turning their vision into a difference we make,
                one child at a time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="School Leadership"
              title="Correspondent &amp; Principal"
              description="The people leading ICM Jubilee English Medium School day to day, carrying the founders' vision into every classroom."
            />
          </Reveal>

          <div className="mt-14 space-y-20">
            {leadership.map((person) => (
              <FounderProfile key={person.role} {...person} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
