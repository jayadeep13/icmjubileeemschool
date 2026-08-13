import Image from "next/image";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imagePosition = "center top",
  marqueeImages,
  contentPadding = "py-20 sm:py-28",
}) {
  const hasMarquee = Boolean(marqueeImages?.length);
  const hasBackgroundMedia = Boolean(image) || hasMarquee;

  return (
    <section className="relative bg-navy-950 overflow-hidden">
      {image && (
        <div
          className="absolute inset-0 bg-cover"
          style={{ backgroundImage: `url(${image})`, backgroundPosition: imagePosition }}
          aria-hidden="true"
        />
      )}

      {hasMarquee && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="flex h-full w-max animate-marquee-slow">
            {[...marqueeImages, ...marqueeImages].map((src, i) => (
              <div key={i} className="relative h-full w-[240px] sm:w-[340px] shrink-0">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                  priority={i < marqueeImages.length}
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-navy-950/78" />
        </div>
      )}

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10"
        aria-hidden="true"
      />
      <div className={`container-page relative ${contentPadding}`}>
        <div
          className={
            hasBackgroundMedia
              ? "inline-block max-w-2xl bg-navy-950/70 backdrop-blur-sm rounded-lg px-6 py-6 sm:px-8 sm:py-8"
              : ""
          }
        >
          {eyebrow && <p className="eyebrow text-gold-400 mb-4">{eyebrow}</p>}
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white max-w-2xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl leading-relaxed text-white/80">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
