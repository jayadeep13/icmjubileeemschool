import Image from "next/image";
import { UserRound } from "lucide-react";

export default function LeadershipCard({ role, name, qualification, photo }) {
  return (
    <div className="group bg-white border border-paper-line rounded-md overflow-hidden shadow-[0_1px_2px_rgba(16,28,71,0.04)] hover:shadow-[0_16px_32px_rgba(16,28,71,0.14)] hover:-translate-y-1.5 transition-all duration-300">
      <div className="relative aspect-[4/3] bg-navy-50 overflow-hidden">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            fill
            sizes="(min-width: 640px) 24rem, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center">
            <UserRound size={56} className="text-navy-900/20" />
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="eyebrow text-green-700 mb-2">{role}</p>
        <h3 className="font-display text-xl font-semibold text-navy-950">
          {name}
        </h3>
        {qualification && (
          <p className="text-sm text-ink-500 mt-1">{qualification}</p>
        )}
      </div>
    </div>
  );
}
