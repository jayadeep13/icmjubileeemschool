import * as Icons from "lucide-react";

export default function InfoCard({ icon, title, description }) {
  const Icon = Icons[icon] || Icons.Sparkles;
  return (
    <div className="group bg-white border border-paper-line rounded-md p-7 hover:border-navy-900/20 hover:shadow-[0_12px_28px_-16px_rgba(16,28,71,0.25)] transition-all duration-300">
      <div className="h-11 w-11 rounded-full bg-green-50 flex items-center justify-center mb-5 group-hover:bg-gold-50 transition-colors">
        <Icon size={20} className="text-green-700 group-hover:text-gold-600 transition-colors" />
      </div>
      <h3 className="font-display text-lg font-semibold text-navy-950 mb-2">
        {title}
      </h3>
      <p className="text-sm text-ink-500 leading-relaxed">{description}</p>
    </div>
  );
}
