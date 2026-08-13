import {
  HeartHandshake,
  Sparkles,
  Users,
  Scale,
  Wallet,
  FlaskConical,
  GraduationCap,
  Award,
  Target,
  Eye,
  Compass,
} from "lucide-react";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { MEDIA_CARD_ACCENTS } from "@/components/MediaCard";
import { schoolData } from "@/data/schoolData";

export const metadata = {
  title: "About Us",
  description:
    "Learn about ICM Jubilee English Medium School — our belief in accessible, quality education for every child, our teaching philosophy and our values.",
};

const teacherPoints = [
  {
    icon: GraduationCap,
    title: "Kerala-Trained Teachers",
    body: "Specially trained educators known for a disciplined, child-first approach to teaching.",
  },
  {
    icon: Award,
    title: "TTC & B.Ed Qualified",
    body: "Every teacher is a certified professional — formally trained, not just experienced.",
  },
  {
    icon: Target,
    title: "Equal Focus, Every Subject",
    body: "No subject takes a back seat — each one gets the same dedicated attention and care.",
  },
];

const coreValues = [
  {
    icon: HeartHandshake,
    title: "Love",
    body: "Warmth and genuine care in every interaction with every child.",
  },
  {
    icon: Users,
    title: "Care",
    body: "Attentiveness to each child's individual growth, not just the classroom average.",
  },
  {
    icon: Sparkles,
    title: "Serve",
    body: "A spirit of service that shapes how we teach, guide and support our families.",
  },
  {
    icon: Scale,
    title: "Inclusivity",
    body: "Equal opportunity for every child, irrespective of caste, religion or background.",
  },
  {
    icon: Wallet,
    title: "Affordability",
    body: "Quality education kept genuinely within reach of every family we serve.",
  },
  {
    icon: FlaskConical,
    title: "Real Learning",
    body: "Understanding through experiments and real examples — not rote memorisation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A School Built on Love, Care & Serve"
        description="An English-medium school in Hanuman Junction, dedicated to nurturing curious, confident and compassionate learners."
        image="/about.png"
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our School"
            title="Who We Are"
            description="ICM Jubilee English Medium School was founded on a simple belief: that every child deserves an education rooted equally in knowledge and character."
          />

          <div className="mt-14 grid lg:grid-cols-[26rem_1fr] gap-10 lg:gap-14 items-center">
            <Reveal variant="left">
              <div className="group">
                <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-paper-line shadow-[0_1px_2px_rgba(16,28,71,0.04)] transition-shadow duration-300 group-hover:shadow-[0_20px_40px_rgba(16,28,71,0.16)]">
                  <Image
                    src="/about1.png"
                    alt="Students of ICM Jubilee English Medium School with their books"
                    fill
                    sizes="(min-width: 1024px) 26rem, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal variant="up" delay={120}>
              <div className="space-y-4">
                <p className="text-ink-500 leading-relaxed">
                  At ICM Jubilee English Medium School, our purpose is
                  simple: every child, regardless of their family&rsquo;s
                  means, deserves a real,{" "}
                  <strong className="text-navy-950 font-semibold">
                    quality education
                  </strong>
                  . We keep our fees{" "}
                  <strong className="text-navy-950 font-semibold">
                    genuinely low
                  </strong>{" "}
                  — not as a compromise, but as a promise — so that no
                  family in Hanuman Junction or the surrounding villages
                  ever has to choose between affording school and giving
                  their child a proper start in life.
                </p>
                <p className="text-ink-500 leading-relaxed">
                  That promise is carried by teachers who are{" "}
                  <strong className="text-navy-950 font-semibold">
                    qualified, experienced
                  </strong>{" "}
                  and genuinely invested in every child&rsquo;s growth —
                  including specially trained educators from{" "}
                  <strong className="text-green-700 font-semibold">
                    Kerala
                  </strong>
                  , known for their disciplined, child-first approach to
                  teaching. Every classroom is led with real care, not just
                  curriculum.
                </p>
                <p className="text-ink-500 leading-relaxed">
                  We also believe learning should be heard, not just read.
                  Our classrooms are built around open{" "}
                  <strong className="text-navy-950 font-semibold">
                    communication
                  </strong>{" "}
                  and hands-on,{" "}
                  <strong className="text-navy-950 font-semibold">
                    activity-based learning
                  </strong>{" "}
                  — group projects, discussions and real examples — so
                  children don&rsquo;t just memorise lessons, they
                  understand them, express them, and carry them forward
                  with confidence.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-32 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/campuslife.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover animate-slow-zoom"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        <div className="container-page relative grid lg:grid-cols-[1fr_18rem] gap-16 items-center">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-gold-400 mb-3">Our Belief</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Quality Education, For Every Child
              </h2>
              <p className="mt-6 text-white/80 leading-relaxed">
                We believe education is the right of every child —
                irrespective of caste, religion or background. That belief
                is why we work to keep our fees{" "}
                <strong className="text-white font-semibold">
                  genuinely affordable
                </strong>{" "}
                without compromising on quality: every family in our
                community should be able to give their child a real
                education, because every single child deserves that chance.
              </p>
              <p className="mt-4 text-white/80 leading-relaxed">
                From{" "}
                <strong className="text-white font-semibold">
                  {schoolData.classesOffered}
                </strong>
                , every child learns in a caring, English-medium
                environment — guided by qualified, experienced teachers who
                bring lessons to life through real examples, not rote
                memorisation.
              </p>
              <p className="mt-4 text-white/80 leading-relaxed">
                This belief is not just a mission statement on a wall — it
                shapes every decision we make, from how we set our fees to
                how we train our teachers, so that{" "}
                <strong className="text-gold-400 font-semibold">
                  quality education
                </strong>{" "}
                stays within genuine reach of every family in Hanuman
                Junction and the villages around it.
              </p>
            </div>
          </Reveal>

          <div className="relative hidden lg:block h-72">
            <div className="absolute top-0 right-2 w-52">
              <Reveal variant="right" delay={150}>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-5 shadow-2xl animate-float-3d-a">
                  <p className="font-display text-2xl font-semibold text-gold-400 leading-snug">
                    {schoolData.classesOffered}
                  </p>
                  <p className="text-sm text-white/70 mt-1">
                    One caring campus, every year covered
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="absolute top-36 right-10 w-52">
              <Reveal variant="right" delay={320}>
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-5 shadow-2xl animate-float-3d-b">
                  <p className="font-display text-3xl font-semibold text-gold-400">
                    Love, Care, Serve
                  </p>
                  <p className="text-sm text-white/70 mt-1">
                    The philosophy behind every classroom
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Teaching Method"
            title="Learning That Actually Makes Sense"
            description="We don't teach by rote. Our teachers bring every topic and concept to life through realistic examples and hands-on experiments, so children understand what they learn instead of just memorising it — with equal focus given to every subject."
          />

          <div className="mt-14 bg-paper-soft border border-paper-line rounded-2xl p-8 sm:p-12">
            <Reveal>
              <div className="flex items-center gap-4 mb-10">
                <div className="h-14 w-14 rounded-full bg-white border border-paper-line flex items-center justify-center shrink-0 shadow-sm">
                  <GraduationCap size={26} className="text-navy-900" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-navy-950">
                    Our Teachers
                  </h3>
                  <p className="text-sm text-ink-500 mt-1">
                    Qualified, experienced educators committed to bringing
                    out the best in every child.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-3 gap-6">
              {teacherPoints.map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} variant="up" delay={i * 120}>
                  <div className="group bg-white border border-paper-line rounded-xl p-6 h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(16,28,71,0.12)]">
                    <div className="h-11 w-11 rounded-full bg-gold-50 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} className="text-gold-600" />
                    </div>
                    <h4 className="font-display text-base font-semibold text-navy-950 mb-1.5">
                      {title}
                    </h4>
                    <p className="text-sm text-ink-500 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="sunray-divider container-page" />

      <section className="relative py-20 sm:py-28 bg-paper-soft overflow-hidden">
        <div
          className="absolute -left-24 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-gold-500/10"
          aria-hidden="true"
        />
        <div
          className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-green-500/10"
          aria-hidden="true"
        />

        <div className="container-page relative">
          <Reveal>
            <SectionHeading eyebrow="Our Purpose" title="Vision &amp; Mission" align="center" />
          </Reveal>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <Reveal variant="left" delay={100}>
              <div className="group relative bg-navy-950 rounded-2xl p-9 sm:p-10 h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(16,28,71,0.35)]">
                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/10 animate-float-3d-a"
                  aria-hidden="true"
                />
                <div className="relative h-12 w-12 rounded-full bg-white/10 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Eye size={22} className="text-gold-400" />
                </div>
                <p className="relative eyebrow text-gold-400 mb-3">Vision</p>
                <p className="relative font-display text-xl sm:text-2xl text-white leading-snug">
                  Nurturing confident, compassionate and capable young
                  learners prepared to face the future with knowledge,
                  character and purpose.
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" delay={220}>
              <div className="group relative bg-white border border-paper-line rounded-2xl p-9 sm:p-10 h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(16,28,71,0.14)]">
                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-green-500/10 animate-float-3d-b"
                  aria-hidden="true"
                />
                <div className="relative h-12 w-12 rounded-full bg-green-50 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Compass size={22} className="text-green-700" />
                </div>
                <p className="relative eyebrow text-green-700 mb-3">Mission</p>
                <p className="relative font-display text-xl sm:text-2xl text-navy-950 leading-snug">
                  To provide a supportive learning environment that
                  encourages academic growth, creativity, discipline, values
                  and holistic development.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="What We Stand For" title="Our Core Values" align="center" />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map(({ icon: Icon, title, body }, i) => {
              const accent = MEDIA_CARD_ACCENTS[i % MEDIA_CARD_ACCENTS.length];
              return (
                <Reveal key={title} variant="up" delay={i * 100}>
                  <div className="group relative bg-white border border-paper-line rounded-xl overflow-hidden h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(16,28,71,0.14)] cursor-default">
                    <div
                      className={`h-1 w-full bg-gradient-to-r ${accent.bar} scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100`}
                    />
                    <div className="p-7">
                      <div
                        className={`h-11 w-11 rounded-full ${accent.bg} flex items-center justify-center mb-4 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6`}
                      >
                        <Icon size={20} className={accent.text} />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-navy-950 mb-1.5">
                        {title}
                      </h3>
                      <p className="text-sm text-ink-500 leading-relaxed">
                        {body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-paper-soft">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <Reveal variant="left">
            <div>
              <SectionHeading
                eyebrow="Our Community"
                title="Our Community &amp; Vision for Children"
              />
              <p className="mt-6 text-ink-500 leading-relaxed">
                We see education as a shared journey between school and
                family. Every child who walks through our doors is treated
                as an individual — encouraged to ask questions, build
                friendships and grow into a confident, responsible young
                citizen.
              </p>
              <p className="mt-4 text-ink-500 leading-relaxed">
                {schoolData.placeholder.editable}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className="group relative aspect-[4/3] rounded-md overflow-hidden border border-paper-line shadow-[0_1px_2px_rgba(16,28,71,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(16,28,71,0.16)]">
              <Image
                src="/cultureactivity.png"
                alt="Students performing a cultural programme with families and teachers watching at ICM Jubilee English Medium School"
                fill
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
