"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, GraduationCap, Loader2, Plus, X } from "lucide-react";

export default function AdminClassLevels() {
  const [levels, setLevels] = useState([]);
  const [newLevel, setNewLevel] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let ignore = false;

    fetch("/api/class-levels", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load class levels.");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setLevels(data.levels);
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

  const save = async (nextLevels) => {
    setSaveError("");
    setSaved(false);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/class-levels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ levels: nextLevels }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setLevels(data.levels);
      setSaved(true);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = newLevel.trim();
    if (!trimmed || levels.includes(trimmed)) return;
    setLevels((prev) => [...prev, trimmed]);
    setNewLevel("");
    setSaved(false);
  };

  const handleRemove = (level) => {
    setLevels((prev) => prev.filter((l) => l !== level));
    setSaved(false);
  };

  const handleResetToDefault = () => save([]);

  return (
    <div className="relative bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-6 sm:p-8 mb-14 overflow-hidden">
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-navy-900 via-navy-700 to-navy-900" />

      <div className="flex items-center gap-3.5 mb-1">
        <span className="h-9 w-9 rounded-full bg-navy-50 flex items-center justify-center shrink-0">
          <GraduationCap size={16} className="text-navy-900" />
        </span>
        <h2 className="font-display text-xl font-semibold text-navy-950">
          Classes Offered
        </h2>
      </div>
      <p className="text-sm text-ink-500 mb-6">
        Shown on the Academics page and in the admission form&apos;s class
        dropdown. Add classes (e.g. Class 8, 9, 10) as the school grows —
        order matters, so add them from youngest to oldest.
      </p>

      {loading ? (
        <p className="text-sm text-ink-500">Loading…</p>
      ) : loadError ? (
        <p className="text-sm text-maroon-600">{loadError}</p>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mb-5">
            {levels.map((level) => (
              <span
                key={level}
                className="inline-flex items-center gap-2 pl-4 pr-2 py-2 rounded-full bg-paper-soft border border-paper-line text-sm font-medium text-navy-900"
              >
                {level}
                <button
                  type="button"
                  onClick={() => handleRemove(level)}
                  aria-label={`Remove ${level}`}
                  className="h-5 w-5 rounded-full flex items-center justify-center text-ink-500 hover:bg-maroon-600 hover:text-white transition-colors"
                >
                  <X size={13} />
                </button>
              </span>
            ))}
            {levels.length === 0 && (
              <p className="text-sm text-ink-500">No classes added yet.</p>
            )}
          </div>

          <form onSubmit={handleAdd} className="flex gap-3">
            <input
              type="text"
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value)}
              placeholder="e.g. Class 8"
              className="flex-1 max-w-[220px] rounded-md border border-paper-line bg-paper-soft/40 px-4 py-2.5 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
            />
            <button
              type="submit"
              disabled={!newLevel.trim()}
              className="inline-flex items-center gap-1.5 rounded-sm border border-navy-900/20 text-navy-900 px-4 py-2.5 text-sm font-semibold hover:bg-navy-50 transition-colors disabled:opacity-40"
            >
              <Plus size={15} /> Add
            </button>
          </form>

          {saveError && <p className="text-sm text-maroon-600 mt-4">{saveError}</p>}

          <div className="flex items-center gap-4 mt-6">
            <button
              type="button"
              disabled={saving || levels.length === 0}
              onClick={() => save(levels)}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-6 py-3 text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60"
            >
              {saving && <Loader2 size={16} className="animate-spin" />}
              Save Changes
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleResetToDefault}
              className="text-sm font-medium text-ink-500 hover:text-maroon-600 transition-colors disabled:opacity-40"
            >
              Reset to Default
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-sm text-green-700">
                <CheckCircle2 size={16} /> Saved
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
