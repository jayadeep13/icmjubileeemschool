import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageTransition from "@/components/PageTransition";
import { schoolData, siteMeta } from "@/data/schoolData";
import { getAdmissionsYear } from "@/lib/admissionsYear";


export const metadata = {
  metadataBase: new URL(siteMeta.siteUrl),
  title: {
    default: siteMeta.title,
    template: "%s | ICM Jubilee English Medium School, Hanuman Junction",
  },
  description: siteMeta.description,
  keywords: [
    "ICM Jubilee English Medium School",
    "English medium school Hanuman Junction",
    "school in Hanuman Junction",
    "school in Bapulapadu Mandal",
    "school in Krishna District",
    "school admissions Andhra Pradesh",
    "Nursery to 7th class school",
    "best school Hanuman Junction",
    "affordable English medium school Andhra Pradesh",
  ],
  authors: [{ name: schoolData.name }],
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: siteMeta.siteUrl,
    siteName: schoolData.name,
    images: ["/logo.png"],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteMeta.title,
    description: siteMeta.description,
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "/",
  },
};

// Keeps the rest of the site statically cached while letting the
// admissions-year banner pick up admin edits within about a minute, instead
// of forcing every page under this layout to render dynamically on every
// request.
export const revalidate = 60;

export default async function RootLayout({ children }) {
  const admissionsYear = await getAdmissionsYear();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "School",
    name: schoolData.name,
    url: siteMeta.siteUrl,
    description: siteMeta.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: schoolData.address.line1,
      addressLocality: "Bapulapadu Mandal",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    telephone: schoolData.contact.phones[0],
    email: schoolData.contact.email,
    logo: `${siteMeta.siteUrl}/logo.png`,
    image: `${siteMeta.siteUrl}/logo.png`,
    sameAs: [
      schoolData.social.instagram,
      schoolData.social.facebook,
      schoolData.social.youtube,
    ],
  };

  return (
    <html lang="en">
      <body className="antialiased bg-paper text-ink-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy-900 focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>
        <PageTransition />
        <AnnouncementBar year={admissionsYear} />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
