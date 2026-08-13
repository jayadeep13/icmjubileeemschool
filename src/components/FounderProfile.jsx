import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function FounderProfile({ name, role, photo, imageSide = "left", bio }) {
  const imageFirst = imageSide !== "right";

  return (
    <div className="grid lg:grid-cols-[26rem_1fr] gap-8 lg:gap-12 items-center">
      <div className={imageFirst ? "lg:order-1" : "lg:order-2"}>
        <Reveal variant={imageFirst ? "left" : "right"}>
          <div className="group max-w-sm mx-auto lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/5] rounded-md overflow-hidden border border-paper-line bg-navy-50 shadow-[0_1px_2px_rgba(16,28,71,0.04)] transition-shadow duration-300 group-hover:shadow-[0_20px_40px_rgba(16,28,71,0.16)]">
              {photo ? (
                <Image
                  src={photo}
                  alt={name}
                  fill
                  sizes="(min-width: 1024px) 26rem, 20rem"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-ink-300 text-sm">
                  Photo coming soon
                </div>
              )}
            </div>
            <div className="mt-4 text-center lg:text-left">
              <p className="font-display text-lg font-semibold text-navy-950">
                {name}
              </p>
              <p className="text-sm text-green-700 font-medium mt-0.5">{role}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
        <Reveal variant="up" delay={100}>
          <p className="eyebrow text-green-700 mb-2">{role}</p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy-950 mb-4">
            {name}
          </h3>
        </Reveal>
        <div className="space-y-4">
          {bio.map((paragraph, i) => (
            <Reveal key={i} variant="up" delay={200 + i * 120}>
              <p className="text-ink-500 leading-relaxed">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
