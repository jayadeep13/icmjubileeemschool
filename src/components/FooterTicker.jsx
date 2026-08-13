import { getNotificationText } from "@/lib/notification";

export default async function FooterTicker() {
  const text = await getNotificationText();
  if (!text) return null;

  const repeated = Array.from({ length: 8 })
    .map(() => text)
    .join("   •   ");

  return (
    <div
      className="bg-navy-950 text-white overflow-hidden py-3 border-y border-navy-900"
      role="status"
    >
      <div className="flex w-max whitespace-nowrap animate-marquee">
        <span className="pr-3 text-sm font-semibold tracking-wide">{repeated}   •   </span>
        <span className="pr-3 text-sm font-semibold tracking-wide" aria-hidden="true">
          {repeated}   •
        </span>
      </div>
    </div>
  );
}
