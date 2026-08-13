import PageHero from "@/components/PageHero";
import FooterTicker from "@/components/FooterTicker";
import GalleryGrid from "@/components/GalleryGrid";
import { getGalleryData } from "@/lib/gallery";

export const metadata = {
  title: "Gallery",
  description: "Photo gallery of ICM Jubilee English Medium School, Hanuman Junction.",
};

export const revalidate = 0;

export default async function GalleryPage() {
  const { categories, items } = await getGalleryData();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at ICM Jubilee"
        description="A growing photo gallery of campus, classrooms, students and school events."
        image="/gallery.png"
      />
      <FooterTicker />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <GalleryGrid categories={categories} items={items} />
        </div>
      </section>
    </>
  );
}
