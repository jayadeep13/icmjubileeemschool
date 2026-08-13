import { GraduationCap, ImageIcon } from "lucide-react";
import * as Icons from "lucide-react";
import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import MediaCard from "@/components/MediaCard";
import Reveal from "@/components/Reveal";
import { academicSections, facilitiesHighlights } from "@/data/activitiesData";
import { getClassLevels } from "@/lib/classLevels";

export const metadata = {
  title: "Academics",
  description:
    "Academic philosophy and classes offered at ICM Jubilee English Medium School, Nursery to 7th Class.",
};

export default async function AcademicsPage() {
  const classLevels = await getClassLevels();
  const journeyTitle = `${classLevels[0]} to ${classLevels[classLevels.length - 1]}`;

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Learning, Built Stage by Stage"
        description="An English-medium academic journey from Nursery through Class 7."
        image="/studentengagement.png"
        imagePosition="center 30%"
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Classes Offered"
            title={journeyTitle}
            description="Every stage of your child's early education, all on one campus."
          />
          <div className="mt-14 flex flex-wrap gap-4">
            {classLevels.map((level) => (
              <div
                key={level}
                className="group flex items-center gap-3 bg-white border border-paper-line border-l-4 border-l-gold-500 rounded-lg px-6 py-4 shadow-[0_1px_2px_rgba(16,28,71,0.04)] hover:shadow-[0_10px_24px_rgba(16,28,71,0.12)] hover:-translate-y-1 transition-all duration-300"
              >
                <GraduationCap size={18} className="text-green-700" />
                <span className="font-display text-base font-semibold text-navy-950 whitespace-nowrap">
                  {level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sunray-divider container-page" />

      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow="Academic Programme"
            title="Our Approach to Learning"
            description="Seven ways we shape a well-rounded education, from academic fundamentals to creativity and character."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {academicSections.map((section, i) => (
              <MediaCard key={section.title} {...section} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Built for Learning"
            title="Resources That Support the Classroom"
            description="Digital classrooms, a computer lab and a library — the tools that back up how we teach."
          />
          <div className="mt-14 space-y-8">
            {facilitiesHighlights.map((f, i) => (
              <Reveal key={f.title} delay={i * 120}>
                <ResourceCard {...f} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-paper-soft">
        <div className="container-page text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy-950">
            Curious about a class placement for your child?
          </h2>
          <Button href="/admissions" variant="primary" className="mt-7">
            Visit Admissions
          </Button>
        </div>
      </section>
    </>
  );
}

function ResourceCard({ image, title, description, icon }) {
  const Icon = Icons[icon] || Icons.Sparkles;

  return (
    <div className="rounded-xl overflow-hidden shadow-[0_16px_40px_rgba(16,28,71,0.14)]">
      <div className="relative h-64 sm:h-[26rem] overflow-hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover animate-slow-zoom"
          />
        ) : (
          <div className="h-full w-full bg-navy-50 flex items-center justify-center text-navy-900/15">
            <ImageIcon size={28} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/0 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-center gap-4">
          <span className="h-12 w-12 rounded-full bg-gold-500 flex items-center justify-center shrink-0">
            <Icon size={22} className="text-navy-950" />
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            {title}
          </h3>
        </div>
      </div>
      <div className="bg-white border border-t-0 border-paper-line p-6 sm:p-8">
        <p className="text-ink-500 leading-relaxed max-w-3xl">{description}</p>
      </div>
    </div>
  );
}
