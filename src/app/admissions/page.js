import { Phone, FileText, ClipboardCheck, School, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import SectionHeading from "@/components/SectionHeading";
import AdmissionForm from "@/components/AdmissionForm";
import { schoolData } from "@/data/schoolData";
import { getAdmissionsYear } from "@/lib/admissionsYear";
import { getClassLevels } from "@/lib/classLevels";

export async function generateMetadata() {
  const year = await getAdmissionsYear();
  return {
    title: "Admissions",
    description: `Admissions open for ${year} at ICM Jubilee English Medium School, Nursery to 7th Class. Submit an admission enquiry today.`,
  };
}

const process = [
  {
    title: "Admission Enquiry",
    body: "Reach out by phone, WhatsApp or the enquiry form below to begin the process.",
  },
  {
    title: "School Visit",
    body: "Visit the school campus to learn more and meet the team.",
  },
  {
    title: "Documents Required",
    body: "The school will guide you on the documents needed for admission.",
  },
  {
    title: "Admission Confirmation",
    body: "Once details are verified, the school will confirm the admission.",
  },
];

export default async function AdmissionsPage() {
  const year = await getAdmissionsYear();
  const classLevels = await getClassLevels();
  const waHref = `https://wa.me/${schoolData.contact.whatsappNumber}?text=${encodeURIComponent(
    schoolData.contact.whatsappMessage
  )}`;

  return (
    <>
      <PageHero
        eyebrow={`Admissions ${year}`}
        title={`Admissions Open for ${year}`}
        description={`${schoolData.classesOffered} · ${schoolData.medium}`}
        image="/admissions.png"
        imagePosition="center 6%"
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading
              eyebrow="How It Works"
              title="Admission Process"
              description="A simple, guided path to enrolling your child at ICM Jubilee."
            />
            <div className="mt-10">
              {process.map(({ title, body }, i) => (
                <div
                  key={title}
                  className={`flex gap-6 py-6 ${
                    i < process.length - 1 ? "border-b border-paper-line" : ""
                  }`}
                >
                  <span className="font-display text-5xl font-semibold text-gold-500/30 leading-none shrink-0 w-16 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-lg font-semibold text-navy-950">
                      {title}
                    </h3>
                    <p className="text-sm text-ink-500 mt-1 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-4 border-l-4 border-gold-500 bg-gold-50/60 rounded-r-md p-6">
              <ClipboardCheck size={20} className="text-gold-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-semibold text-navy-950 mb-1">
                  Fee Details
                </h4>
                <p className="text-sm text-ink-600">
                  Fee details will be shared by the school administration.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`tel:${schoolData.contact.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-sm bg-navy-900 text-white px-6 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <Phone size={16} /> Call the School
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-green-700 text-green-700 px-6 py-3.5 text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                <MessageCircle size={16} /> WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div>
            <div className="bg-white border border-paper-line rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(16,28,71,0.04)]">
              <div className="bg-navy-950 px-8 py-6 sm:px-10 sm:py-7">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Admission Enquiry Form
                </h3>
                <p className="text-sm text-white/60 mt-1">
                  Fields marked <span className="text-gold-400">*</span> are
                  required.
                </p>
              </div>
              <div className="p-8 sm:p-10">
                <AdmissionForm classLevels={classLevels} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-paper-soft">
        <div className="container-page grid sm:grid-cols-2 gap-8 max-w-3xl">
          <div className="flex gap-4">
            <span className="h-10 w-10 rounded-full bg-white border border-paper-line flex items-center justify-center shrink-0">
              <School size={17} className="text-navy-900" />
            </span>
            <div>
              <h4 className="font-display font-semibold text-navy-950 mb-1">
                Eligibility
              </h4>
              <p className="text-sm text-ink-500">
                Eligibility criteria will be confirmed by the school
                administration for each class.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="h-10 w-10 rounded-full bg-white border border-paper-line flex items-center justify-center shrink-0">
              <FileText size={17} className="text-navy-900" />
            </span>
            <div>
              <h4 className="font-display font-semibold text-navy-950 mb-1">
                Documents Required
              </h4>
              <p className="text-sm text-ink-500">
                A list of required documents will be shared during the school
                visit or enquiry process.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
