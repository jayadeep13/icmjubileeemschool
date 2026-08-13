"use client";

import { useEffect, useState } from "react";
import { CalendarCheck2, CheckCircle2, Loader2 } from "lucide-react";

export default function AdminAdmissionsYear() {
  const [year, setYear] = useState("");
  const [auto, setAuto] = useState("");
  const [isOverridden, setIsOverridden] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let ignore = false;

    fetch("/api/admissions-year", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load the admissions year.");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setYear(data.year);
        setAuto(data.auto);
        setIsOverridden(data.isOverridden);
        setInput(data.isOverridden ? data.year : "");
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
      const res = await fetch("/api/admin/admissions-year", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ year: value }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setYear(data.year);
      setIsOverridden(!!value.trim());
      setSaved(true);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    save(input);
  };

  const handleReset = () => {
    setInput("");
    save("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-6 sm:p-8 mb-14 overflow-hidden"
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-green-600 via-green-500 to-green-600" />

      <div className="flex items-center gap-3.5 mb-1">
        <span className="h-9 w-9 rounded-full bg-green-50 flex items-center justify-center shrink-0">
          <CalendarCheck2 size={16} className="text-green-700" />
        </span>
        <h2 className="font-display text-xl font-semibold text-navy-950">
          Admissions Year
        </h2>
      </div>
      <p className="text-sm text-ink-500 mb-6">
        Shown across the site as &quot;Admissions Open for {"{year}"}&quot;.
        By default it updates automatically every 1st January (India time) —
        set an override below only if you want to switch it early.
      </p>

      {loading ? (
        <p className="text-sm text-ink-500">Loading…</p>
      ) : loadError ? (
        <p className="text-sm text-maroon-600">{loadError}</p>
      ) : (
        <>
          <p className="text-sm text-ink-700 mb-4">
            Currently showing <span className="font-semibold text-navy-950">{year}</span>{" "}
            {isOverridden ? (
              <span className="text-gold-600">(manual override)</span>
            ) : (
              <span className="text-green-700">(automatic, IST)</span>
            )}
          </p>

          <label className="block text-sm font-medium text-ink-700 mb-1.5">
            Override year
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setSaved(false);
            }}
            placeholder={`Automatic (${auto})`}
            className="w-full max-w-[200px] rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
          />

          {saveError && <p className="text-sm text-maroon-600 mt-2">{saveError}</p>}

          <div className="flex items-center gap-4 mt-4">
            <button
              type="submit"
              disabled={saving || !input.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-6 py-3 text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60"
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              Save Override
            </button>
            <button
              type="button"
              disabled={saving || !isOverridden}
              onClick={handleReset}
              className="text-sm font-medium text-ink-500 hover:text-maroon-600 transition-colors disabled:opacity-40"
            >
              Reset to Automatic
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
