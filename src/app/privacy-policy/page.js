import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <FooterTicker />
      <section className="py-20 sm:py-28">
        <div className="container-page max-w-2xl prose-sm">
          <p className="text-ink-500 leading-relaxed">
            ICM Jubilee English Medium School respects the privacy of
            visitors to this website. Information submitted through our
            enquiry and contact forms is used only to respond to your
            enquiry and is not shared with third parties without consent.
          </p>
          <p className="text-ink-500 leading-relaxed mt-4">
            This policy is a placeholder and will be updated with the
            school&apos;s finalised privacy policy. Add school-approved
            content here.
          </p>
        </div>
      </section>
    </>
  );
}
