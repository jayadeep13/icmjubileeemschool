import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms &amp; Conditions" />
      <FooterTicker />
      <section className="py-20 sm:py-28">
        <div className="container-page max-w-2xl prose-sm">
          <p className="text-ink-500 leading-relaxed">
            This website is provided by ICM Jubilee English Medium School
            for informational purposes. Content is subject to change, and
            all admissions decisions remain at the discretion of the school
            administration.
          </p>
          <p className="text-ink-500 leading-relaxed mt-4">
            This page is a placeholder and will be updated with the
            school&apos;s finalised terms. Add school-approved content here.
          </p>
        </div>
      </section>
    </>
  );
}
