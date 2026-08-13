import { Bus, Phone, ArrowRight, ImageIcon } from "lucide-react";
import * as Icons from "lucide-react";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import MediaCard, { MEDIA_CARD_ACCENTS } from "@/components/MediaCard";
import { activityCategories, facilitiesHighlights } from "@/data/activitiesData";
import { schoolData } from "@/data/schoolData";

export const metadata = {
  title: "Campus Life",
  description:
    "Campus life at ICM Jubilee English Medium School — activities, facilities and transport in one place.",
};

export default function CampusLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Life"
        title="Life at ICM Jubilee"
        description="A well-rounded school experience where learning, play, activity and character grow side by side."
        image="/campuslife.png"
        imagePosition="center 35%"
        contentPadding="pt-44 pb-14 sm:pt-52 sm:pb-16"
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Programme Areas" title="Activities" />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activityCategories.map((a, i) => (
              <MediaCard key={a.title} {...a} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page">
          <SectionHeading eyebrow="On Campus" title="Facilities" />
          <div className="mt-14 space-y-16">
            {facilitiesHighlights.map((f, i) => (
              <FacilityRow key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Getting to School" title="Transport" />
          <div className="mt-14 grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-14 items-center max-w-4xl">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-[0_20px_44px_rgba(16,28,71,0.16)] bg-gradient-to-br from-green-600 via-green-700 to-navy-900 flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
                aria-hidden="true"
              />
              <Bus size={72} className="relative text-white/95" />
            </div>

            <div className="bg-white border border-paper-line rounded-lg p-8 sm:p-10 shadow-[0_1px_2px_rgba(16,28,71,0.04)]">
              <div className="h-1 w-14 rounded-full bg-gradient-to-r from-green-600 via-green-500 to-green-600 mb-6" />
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy-950 mb-4">
                School Transport / Van Service
              </h3>
              <p className="text-ink-500 leading-relaxed">
                {schoolData.transport.note}
              </p>
              <p className="text-sm text-ink-500 mt-3">
                Route, fee and vehicle details will be shared by the school
                administration on enquiry.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/admissions" variant="primary">
                  Enquire About Transport
                </Button>
                <a
                  href={`tel:${schoolData.contact.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-sm border border-navy-900/20 text-navy-900 px-6 py-3.5 text-sm font-semibold hover:bg-navy-50 transition-colors"
                >
                  <Phone size={16} /> Call the School
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-paper-soft text-center">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold text-navy-950">
            Want to see the campus in person?
          </h2>
          <p className="text-ink-500 mt-2">
            Schedule a visit to experience ICM Jubilee&apos;s campus life
            first-hand.
          </p>
          <Button href="/admissions" variant="primary" className="mt-6">
            Enquire Now <ArrowRight size={15} />
          </Button>
        </div>
      </section>
    </>
  );
}

function FacilityRow({ image, title, description, icon, index = 0 }) {
  const Icon = Icons[icon] || Icons.Sparkles;
  const accent = MEDIA_CARD_ACCENTS[index % MEDIA_CARD_ACCENTS.length];
  const imageFirst = index % 2 === 0;

  const imageBlock = (
    <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-[0_20px_44px_rgba(16,28,71,0.16)]">
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="h-full w-full bg-paper-soft flex items-center justify-center text-navy-900/15">
          <ImageIcon size={32} />
        </div>
      )}
      <span
        className={`absolute bottom-4 left-4 h-14 w-14 rounded-full ${accent.bg} border border-white/70 shadow-md flex items-center justify-center`}
      >
        <Icon size={24} className={accent.text} />
      </span>
    </div>
  );

  const textBlock = (
    <div>
      <div className={`h-1 w-14 rounded-full bg-gradient-to-r ${accent.bar} mb-6`} />
      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy-950 mb-4">
        {title}
      </h3>
      <p className="text-ink-500 leading-relaxed">{description}</p>
    </div>
  );

  return (
    <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 md:gap-14 items-center">
      {imageFirst ? (
        <>
          {imageBlock}
          {textBlock}
        </>
      ) : (
        <>
          <div className="md:order-2">{imageBlock}</div>
          <div className="md:order-1">{textBlock}</div>
        </>
      )}
    </div>
  );
}
