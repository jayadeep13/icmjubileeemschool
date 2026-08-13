import { ImageIcon } from "lucide-react";
import * as Icons from "lucide-react";
import Image from "next/image";

export const MEDIA_CARD_ACCENTS = [
  { bg: "bg-gold-50", text: "text-gold-600", bar: "from-gold-500 via-gold-400 to-gold-500" },
  { bg: "bg-green-50", text: "text-green-700", bar: "from-green-600 via-green-500 to-green-600" },
  { bg: "bg-navy-50", text: "text-navy-900", bar: "from-navy-900 via-navy-700 to-navy-900" },
  { bg: "bg-maroon-500/10", text: "text-maroon-600", bar: "from-maroon-600 via-maroon-500 to-maroon-600" },
];

export default function MediaCard({ image, title, description, icon, index = 0 }) {
  const Icon = Icons[icon] || Icons.Sparkles;
  const accent = MEDIA_CARD_ACCENTS[index % MEDIA_CARD_ACCENTS.length];

  return (
    <div className="group relative bg-white border border-paper-line rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(16,28,71,0.04)] hover:shadow-[0_16px_32px_rgba(16,28,71,0.14)] hover:-translate-y-1.5 transition-all duration-300">
      <div className={`h-1 w-full bg-gradient-to-r ${accent.bar}`} />
      <div className="relative aspect-[4/3] bg-paper-soft overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-navy-900/15">
            <ImageIcon size={26} />
          </div>
        )}
        <span
          className={`absolute bottom-3 left-3 h-11 w-11 rounded-full ${accent.bg} border border-white/60 shadow-sm flex items-center justify-center`}
        >
          <Icon size={19} className={accent.text} />
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-semibold text-navy-950 mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-ink-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
