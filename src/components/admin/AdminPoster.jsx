"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ImageIcon, Loader2, Trash2, UploadCloud } from "lucide-react";

export default function AdminPoster() {
  const [poster, setPoster] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [saved, setSaved] = useState(false);
  const [removing, setRemoving] = useState(false);

  useEffect(() => {
    let ignore = false;

    fetch("/api/poster", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load the poster.");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setPoster(data.poster || null);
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

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploadError("");
    setSaved(false);

    if (!file) return setUploadError("Choose an image to upload.");

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/poster", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");

      setPoster(data.poster);
      setFile(null);
      e.target.reset();
      setSaved(true);
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!confirm("Remove the current poster? It will stop popping up on the homepage.")) return;
    setRemoving(true);
    try {
      const res = await fetch("/api/admin/poster", { method: "DELETE" });
      if (!res.ok) throw new Error("Remove failed.");
      setPoster(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setRemoving(false);
    }
  };

  return (
    <form
      onSubmit={handleUpload}
      className="relative bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-6 sm:p-8 mb-14 overflow-hidden"
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      <div className="flex items-center gap-3.5 mb-1">
        <span className="h-9 w-9 rounded-full bg-gold-50 flex items-center justify-center shrink-0">
          <ImageIcon size={16} className="text-gold-600" />
        </span>
        <h2 className="font-display text-xl font-semibold text-navy-950">
          Homepage Poster Popup
        </h2>
      </div>
      <p className="text-sm text-ink-500 mb-6">
        Upload a poster (admissions notice, event flyer, announcement) and it
        will pop up automatically for visitors on the homepage. Uploading a
        new image replaces the current one.
      </p>

      {loading ? (
        <p className="text-sm text-ink-500">Loading…</p>
      ) : loadError ? (
        <p className="text-sm text-maroon-600">{loadError}</p>
      ) : (
        <>
          {poster && (
            <div className="mb-6 flex items-start gap-4">
              <div className="relative h-32 w-24 rounded-md overflow-hidden border border-paper-line bg-paper-soft shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={poster.url}
                  alt="Current poster"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-950 mb-1">
                  Currently live on the homepage
                </p>
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={removing}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon-600 hover:text-maroon-700 disabled:opacity-60"
                >
                  {removing ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                  Remove poster
                </button>
              </div>
            </div>
          )}

          <label className="block text-sm font-medium text-ink-700 mb-1.5">
            {poster ? "Replace poster" : "Poster image"}
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setSaved(false);
            }}
            className="w-full text-sm file:mr-4 file:rounded-sm file:border-0 file:bg-navy-900 file:text-white file:px-4 file:py-2.5 file:text-sm file:font-semibold hover:file:bg-navy-800 file:cursor-pointer cursor-pointer rounded-md border border-paper-line bg-paper-soft/40 px-3 py-2.5"
          />

          {uploadError && <p className="text-sm text-maroon-600 mt-4">{uploadError}</p>}

          <div className="flex items-center gap-4 mt-6">
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-8 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <UploadCloud size={16} />
              )}
              Upload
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
