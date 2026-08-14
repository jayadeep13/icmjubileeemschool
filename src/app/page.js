import Link from "next/link";
import Image from "next/image";
import * as Icons from "lucide-react";
import {
  BookOpen,
  Languages,
  CalendarCheck2,
  MapPin,
  ArrowRight,
  Phone,
  Mail,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import FooterTicker from "@/components/FooterTicker";
import PosterPopup from "@/components/PosterPopup";
import { schoolData } from "@/data/schoolData";
import { whyChooseCards, activityCategories, facilitiesHighlights } from "@/data/activitiesData";
import { getAdmissionsYear } from "@/lib/admissionsYear";
import { getClassLevels } from "@/lib/classLevels";

export const revalidate = 0;

export default async function HomePage() {
  const admissionsYear = await getAdmissionsYear();
  const classLevels = await getClassLevels();

  return (
    <>
      <PosterPopup />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div
          className="absolute inset-0 opacity-70 animate-mesh-drift"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, rgba(224,165,58,0.16), transparent 45%), radial-gradient(circle at 80% 20%, rgba(34,110,78,0.12), transparent 45%), radial-gradient(circle at 50% 90%, rgba(16,28,71,0.08), transparent 50%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -left-32 -top-32 h-[26rem] w-[26rem] bg-gradient-to-br from-gold-400/35 via-gold-500/15 to-transparent blur-3xl animate-blob-morph-a"
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 top-1/4 h-[24rem] w-[24rem] bg-gradient-to-br from-green-500/30 via-green-600/12 to-transparent blur-3xl animate-blob-morph-b"
          aria-hidden="true"
        />
        <div
          className="absolute left-1/3 -bottom-16 h-80 w-80 bg-gradient-to-br from-navy-900/20 via-navy-800/8 to-transparent blur-3xl animate-blob-morph-c hidden lg:block"
          aria-hidden="true"
        />
        <div
          className="absolute right-[8%] top-[12%] h-20 w-20 rounded-2xl bg-gradient-to-br from-gold-400/25 to-gold-500/5 border border-gold-500/20 backdrop-blur-sm animate-float-3d-c hidden lg:block"
          aria-hidden="true"
        />
        <div
          className="absolute left-[4%] bottom-[14%] h-14 w-14 rounded-full bg-gradient-to-br from-green-500/25 to-green-600/5 border border-green-500/20 backdrop-blur-sm animate-float-3d-a hidden sm:block"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #101c47 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />
        <div className="container-page relative grid lg:grid-cols-2 gap-10 lg:gap-14 items-center py-12 sm:py-16 lg:py-20">
          <div className="reveal order-2 lg:order-1">
            <p className="eyebrow text-gold-600 mb-4">
              {schoolData.name}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-semibold text-navy-950 leading-[1.12]">
              Where Young Minds
              <br />
              <AnimatedHeadingLine text="Learn, Grow & Lead" delayOffset={0.3} />
            </h1>
            <p className="mt-5 text-ink-500 text-base sm:text-lg leading-relaxed max-w-lg">
              Providing a nurturing English-medium learning environment
              where children are encouraged to discover, learn, grow and
              serve.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about" variant="gold">
                Explore Our School
              </Button>
              <Button href="/admissions" variant="outline">
                Admissions Open
              </Button>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm text-ink-500 hover:text-gold-600 link-underline"
            >
              Talk to Us <ArrowRight size={15} />
            </Link>
          </div>

          <div className="relative reveal order-1 lg:order-2" style={{ animationDelay: "120ms" }}>
            <HeroPhotoArt />
          </div>
        </div>
      </section>

      <FooterTicker />

      {/* INFO STRIP */}
      <section className="bg-white border-b border-paper-line">
        <div className="container-page grid grid-cols-2 sm:grid-cols-4 divide-x divide-paper-line">
          {[
            { icon: BookOpen, label: schoolData.classesOffered },
            { icon: Languages, label: schoolData.medium },
            { icon: CalendarCheck2, label: `Admissions Open ${admissionsYear}` },
            { icon: MapPin, label: "Hanuman Junction" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-2.5 py-8 px-3"
            >
              <Icon size={22} className="text-green-700" />
              <span className="text-xs sm:text-sm font-medium text-ink-700">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* WELCOME */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Welcome"
              title="Welcome to ICM Jubilee English Medium School"
            />
          </Reveal>

          <div className="mt-8 grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <Reveal variant="left" delay={100}>
              <div className="max-w-xl">
                <p className="text-ink-700 leading-relaxed">
                  At ICM Jubilee English Medium School, we believe education
                  is more than academic achievement. It is about nurturing
                  curiosity, confidence, character and compassion.
                </p>
                <p className="mt-4 text-ink-500 leading-relaxed">
                  Our approach centres the child — building a strong academic
                  foundation alongside values, discipline, confidence,
                  communication and creativity, so that every student grows
                  into a thoughtful, responsible young citizen.
                </p>
                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 link-underline"
                >
                  Discover Our School <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="right" delay={200}>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-navy-950 border border-navy-900 shadow-[0_1px_2px_rgba(16,28,71,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(16,28,71,0.25)]">
                <div
                  className="absolute -right-16 -top-16 h-64 w-64 bg-gradient-to-br from-gold-400/30 to-transparent blur-3xl animate-blob-morph-a"
                  aria-hidden="true"
                />
                <div
                  className="absolute -left-10 -bottom-16 h-56 w-56 bg-gradient-to-br from-green-500/25 to-transparent blur-3xl animate-blob-morph-b"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                  }}
                  aria-hidden="true"
                />

                <div className="relative h-full flex flex-col justify-between p-8 sm:p-10">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/logo.png"
                      alt="ICM Jubilee English Medium School crest"
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-contain shrink-0"
                    />
                    <div>
                      <p className="font-display text-lg font-semibold text-white leading-tight">
                        ICM Jubilee
                      </p>
                      <p className="text-[11px] text-white/50 uppercase tracking-[0.14em]">
                        English Medium School
                      </p>
                    </div>
                  </div>

                  <p className="font-display text-2xl sm:text-3xl text-white leading-snug">
                    Where every child is known, encouraged and looked after
                    with care.
                  </p>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-white/10">
                    {[
                      { icon: GraduationCap, label: schoolData.classesOffered },
                      { icon: Languages, label: schoolData.medium },
                      { icon: HeartHandshake, label: "Love · Care · Serve" },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="flex items-center gap-2.5">
                        <Icon size={16} className="text-gold-400 shrink-0" />
                        <p className="text-sm text-white/80">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* RENOVATED CAMPUS / RE-INAUGURATION */}
      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <Reveal variant="left">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-paper-line shadow-[0_20px_50px_rgba(16,28,71,0.16)]">
              <Image
                src="/inogration.jpeg"
                alt="Inauguration of the renovated ICM Jubilee English Medium School building, 20 May 2025"
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div>
              <p className="eyebrow text-gold-600 mb-3">A New Chapter</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-950 leading-tight">
                Our Renovated Building, Blessed &amp; Inaugurated
              </h2>
              <p className="mt-5 text-ink-700 leading-relaxed">
                In May 2025, ICM Jubilee English Medium School marked a proud
                milestone — the blessing and inauguration of our renovated
                school building, a meaningful step forward in giving every
                child a safer, brighter and more welcoming place to learn.
              </p>
              <p className="mt-4 text-ink-500 leading-relaxed">
                The renovated building was blessed and inaugurated by{" "}
                <strong className="text-navy-950 font-semibold">
                  His Grace the Most Rev. Dr. John S. D. Raju Nakka
                </strong>
                , Bishop Primus of the ICM Churches, alongside{" "}
                <strong className="text-navy-950 font-semibold">
                  Dr. John Leo Nakka
                </strong>{" "}
                (MBBS, MS &ndash; Ortho-CL), Vice Chairman of the
                institution.
              </p>
              <p className="mt-4 text-ink-500 leading-relaxed">
                This renewed campus reflects our ongoing commitment — guided
                by our Correspondent, Ravi Kumar Kukati — to keep building an
                environment where children can learn, grow and thrive.
              </p>
              <div className="mt-6 inline-flex items-center gap-2.5 bg-white border border-paper-line rounded-full px-4 py-2 shadow-sm">
                <CalendarCheck2 size={16} className="text-green-700" />
                <span className="text-sm font-semibold text-navy-950">
                  20th May 2025
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CLASSES OFFERED */}
      <section className="relative py-20 sm:py-28 bg-navy-950 overflow-hidden">
        <div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10 blur-2xl animate-float-3d-a"
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 -top-10 h-64 w-64 rounded-full bg-green-500/10 blur-2xl animate-float-3d-b"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 animate-aurora pointer-events-none"
          aria-hidden="true"
        />

        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow="Classes We Offer"
              title="Nursery to Class 7, All Under One Roof"
              align="center"
              light
            />
          </Reveal>
          <div
            className="mt-12 flex flex-wrap justify-center gap-3"
            style={{ perspective: "700px" }}
          >
            {classLevels.map((level, i) => (
              <Reveal key={level} variant="up" delay={i * 40}>
                <span
                  className="animate-chip-wave inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:bg-white/20 hover:border-gold-400/50"
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  {level}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="On Campus"
              title="Facilities Built for Real Learning"
              description="Digital classrooms, a computer lab and a library — the tools that back up how we teach."
              align="center"
            />
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-3 gap-5">
            {facilitiesHighlights.map((f, i) => (
              <Reveal key={f.title} variant="up" delay={i * 100}>
                <div className="group relative aspect-square rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(16,28,71,0.04)] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(16,28,71,0.18)]">
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 font-display text-sm sm:text-base font-semibold text-white">
                    {f.title}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="sunray-divider container-page" />

      {/* QUALITY + AFFORDABILITY */}
      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page grid lg:grid-cols-2 gap-14 items-center">
          <Reveal variant="left">
            <div>
              <p className="eyebrow text-gold-600 mb-3">Why Families Choose Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-950 leading-tight">
                Quality Education, Genuinely Affordable
              </h2>
              <p className="mt-5 text-ink-700 leading-relaxed">
                We believe every child deserves a real education — not just
                those who can afford the highest fees. That is why we work to
                keep our fees genuinely low, without cutting corners on how
                we teach.
              </p>
              <p className="mt-4 text-ink-500 leading-relaxed">
                Families choose ICM Jubilee because they see the difference
                for themselves: qualified teachers, a caring environment, and
                a school that treats affordability as a promise, not a
                marketing line.
              </p>
              <Link
                href="/admissions"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 link-underline"
              >
                See Admissions &amp; Fees <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div className="bg-white border border-paper-line rounded-2xl p-8 sm:p-10 shadow-[0_1px_2px_rgba(16,28,71,0.04)]">
              <div className="space-y-5">
                {whyChooseCards.map((card) => {
                  const Icon = Icons[card.icon] || Icons.Sparkles;
                  return (
                    <div key={card.title} className="flex items-start gap-4">
                      <div className="h-9 w-9 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={16} className="text-green-700" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy-950 text-sm">
                          {card.title}
                        </p>
                        <p className="text-sm text-ink-500 mt-0.5 leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STUDENT LIFE PREVIEW */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Beyond the Classroom"
              title="Campus Life at ICM Jubilee"
              description="A well-rounded school experience that supports learning, activity, creativity and community."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {activityCategories.slice(0, 4).map((a, i) => (
              <Reveal key={a.title} variant="up" delay={i * 90}>
                <div className="group relative aspect-square rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(16,28,71,0.04)] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(16,28,71,0.18)]">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(min-width: 640px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 font-display text-sm sm:text-base font-semibold text-white">
                    {a.title}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link
            href="/campus-life"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 link-underline"
          >
            Explore Campus Life <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <div className="relative bg-navy-950 rounded-2xl overflow-hidden px-8 sm:px-16 py-16 text-center">
              <div className="absolute inset-0" aria-hidden="true">
                <Image
                  src="/celebrations.png"
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-b from-navy-950/95 via-navy-950/88 to-navy-950/95"
                aria-hidden="true"
              />
              <div
                className="absolute -left-20 -bottom-20 h-72 w-72 bg-gradient-to-br from-green-600/25 to-transparent blur-3xl animate-blob-morph-b"
                aria-hidden="true"
              />
              <div
                className="absolute -right-20 -top-20 h-72 w-72 bg-gradient-to-br from-gold-500/25 to-transparent blur-3xl animate-blob-morph-a"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="eyebrow text-gold-400 mb-4">Admissions {admissionsYear}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                  Give Your Child a Strong Beginning
                </h2>
                <p className="mt-3 text-white/70">
                  {schoolData.classesOffered} · {schoolData.medium}
                </p>
                <div className="mt-9 flex flex-wrap justify-center gap-4">
                  <Button href="/admissions" variant="gold">
                    Enquire Now
                  </Button>
                  <a
                    href={`tel:${schoolData.contact.phones[0]}`}
                    className="inline-flex items-center gap-2 rounded-sm border border-white/40 text-white px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
                  >
                    <Phone size={16} /> Call the School
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT PREVIEW */}
      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page grid lg:grid-cols-2 gap-10 items-center">
          <Reveal variant="left">
            <div>
              <SectionHeading
                eyebrow="Visit Us"
                title="Find Us at Hanuman Junction"
                description={schoolData.address.full}
              />
              <div className="mt-7 space-y-3.5">
                {schoolData.contact.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p}`}
                    className="flex items-center gap-3 text-sm text-ink-700 hover:text-navy-950 transition-colors"
                  >
                    <span className="h-9 w-9 rounded-full bg-white border border-paper-line flex items-center justify-center shrink-0">
                      <Phone size={15} className="text-green-700" />
                    </span>
                    {p}
                  </a>
                ))}
                <a
                  href={`mailto:${schoolData.contact.email}`}
                  className="flex items-center gap-3 text-sm text-ink-700 hover:text-navy-950 transition-colors"
                >
                  <span className="h-9 w-9 rounded-full bg-white border border-paper-line flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-green-700" />
                  </span>
                  {schoolData.contact.email}
                </a>
              </div>
              <Button href="/contact" variant="primary" className="mt-7">
                Get Directions &amp; Contact Details
              </Button>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className="rounded-2xl overflow-hidden border border-paper-line shadow-[0_1px_2px_rgba(16,28,71,0.04)] h-72 sm:h-80">
              <iframe
                title="School location map"
                src={schoolData.mapsEmbedSrc}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function HeroPhotoArt() {
  return (
    <div className="relative mx-auto max-w-xl">
      <Image
        src="/about2.png"
        alt="Students of ICM Jubilee English Medium School"
        width={600}
        height={400}
        sizes="(min-width: 1024px) 40rem, 100vw"
        className="relative w-full h-auto"
        priority
      />
    </div>
  );
}

function AnimatedHeadingLine({ text, delayOffset = 0 }) {
  const words = text.split(" ");
  let charIndex = 0;
  return (
    <span className="inline-flex flex-wrap gap-x-[0.28em]">
      {words.map((word, wi) => (
        <span key={wi} className="whitespace-nowrap">
          {word.split("").map((char, ci) => {
            const delay = delayOffset + charIndex * 0.11;
            charIndex += 1;
            return (
              <span
                key={ci}
                className="animate-type-in"
                style={{ animationDelay: `${delay}s` }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
