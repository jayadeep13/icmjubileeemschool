"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Megaphone } from "lucide-react";

const MAX_LENGTH = 300;

export default function AdminNotificationBar() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let ignore = false;

    fetch("/api/notification", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load the notification bar.");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setText(data.text || "");
        setLoading(false);
      })
      .catch((err) => {
        if (ignore) return;
        setLoadError(err.message);
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const save = async (value) => {
    setSaveError("");
    setSaved(false);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setText(data.text || "");
      setSaved(true);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    save(text);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-6 sm:p-8 mb-14 overflow-hidden"
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      <div className="flex items-center gap-3.5 mb-1">
        <span className="h-9 w-9 rounded-full bg-gold-50 flex items-center justify-center shrink-0">
          <Megaphone size={16} className="text-gold-600" />
        </span>
        <h2 className="font-display text-xl font-semibold text-navy-950">
          Footer Notification Bar
        </h2>
      </div>
      <p className="text-sm text-ink-500 mb-6">
        Scrolls continuously above the footer on every page. Leave it empty and
        save to hide the bar.
      </p>

      {loading ? (
        <p className="text-sm text-ink-500">Loading…</p>
      ) : loadError ? (
        <p className="text-sm text-maroon-600">{loadError}</p>
      ) : (
        <>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setSaved(false);
            }}
            maxLength={MAX_LENGTH}
            rows={2}
            placeholder="e.g. Annual Day celebrations on 15th August — all parents invited."
            className="w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none resize-none"
          />
          <p className="text-xs text-ink-500 mt-1.5">
            {text.length}/{MAX_LENGTH}
          </p>

          {saveError && <p className="text-sm text-maroon-600 mt-2">{saveError}</p>}

          <div className="flex items-center gap-4 mt-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-6 py-3 text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60"
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              Save
            </button>
            <button
              type="button"
              disabled={saving || !text}
              onClick={() => {
                setText("");
                save("");
              }}
              className="text-sm font-medium text-ink-500 hover:text-maroon-600 transition-colors disabled:opacity-40"
            >
              Clear & Hide
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-sm text-green-700">
                <CheckCircle2 size={16} /> Saved
              </span>
            )}
          </div>
        </>
      )}
    </form>
  );
}
