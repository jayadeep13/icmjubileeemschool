"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ImageIcon, Loader2, LogOut, Pencil, Trash2, UploadCloud, X } from "lucide-react";

const NEW_CATEGORY_VALUE = "__new__";

export default function AdminGalleryManager() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editCategory, setEditCategory] = useState("");
  const [editNewCategory, setEditNewCategory] = useState("");
  const [editCaption, setEditCaption] = useState("");
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const applyGalleryResponse = (data) => {
    const options = data.categories.filter((c) => c !== "All");
    setCategories(options);
    setItems(data.items);
    setCategory((prev) => prev || options[0] || "");
  };

  // Manual refresh (e.g. after an upload), triggered from an event handler
  // rather than an effect, so it's safe to flip the loading state up front.
  const loadGallery = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await fetch("/api/gallery", { cache: "no-store" });
      if (!res.ok) throw new Error("Could not load gallery.");
      applyGalleryResponse(await res.json());
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    fetch("/api/gallery", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Could not load gallery.");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        applyGalleryResponse(data);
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

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploadError("");

    const resolvedCategory =
      category === NEW_CATEGORY_VALUE ? newCategory.trim() : category;

    if (!file) return setUploadError("Choose an image to upload.");
    if (!resolvedCategory) return setUploadError("Choose or enter a category.");

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", resolvedCategory);
      formData.append("caption", caption);

      const res = await fetch("/api/admin/gallery", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");

      setFile(null);
      setNewCategory("");
      setCaption("");
      e.target.reset();
      await loadGallery();
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this photo? This can't be undone.")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed.");
      setItems((prev) => prev.filter((it) => it.id !== id));
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditCategory(item.category);
    setEditNewCategory("");
    setEditCaption(item.caption);
    setEditError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditError("");
  };

  const handleSaveEdit = async (id) => {
    setEditError("");
    const resolvedCategory =
      editCategory === NEW_CATEGORY_VALUE ? editNewCategory.trim() : editCategory;

    if (!resolvedCategory) return setEditError("Choose or enter a category.");

    setEditSaving(true);
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: resolvedCategory, caption: editCaption }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed.");

      setItems((prev) =>
        prev.map((it) => (it.id === id ? { ...it, ...data.item } : it))
      );
      setCategories((prev) =>
        prev.includes(resolvedCategory) ? prev : [...prev, resolvedCategory]
      );
      setEditingId(null);
    } catch (err) {
      setEditError(err.message);
    } finally {
      setEditSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-10">
        <div>
          <p className="eyebrow text-green-700 mb-2">Admin</p>
          <h1 className="font-display text-3xl font-semibold text-navy-950">
            Gallery Manager
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-sm border border-navy-900/20 text-navy-900 px-4 py-2.5 text-sm font-semibold hover:bg-navy-50 transition-colors"
        >
          <LogOut size={16} /> Log Out
        </button>
      </div>

      <form
        onSubmit={handleUpload}
        className="bg-white border border-paper-line rounded-lg shadow-[0_1px_2px_rgba(16,28,71,0.04)] p-6 sm:p-8 mb-14"
      >
        <h2 className="font-display text-xl font-semibold text-navy-950 mb-6">
          Upload a Photo
        </h2>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">
              Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm file:mr-4 file:rounded-sm file:border-0 file:bg-navy-900 file:text-white file:px-4 file:py-2.5 file:text-sm file:font-semibold hover:file:bg-navy-800 file:cursor-pointer cursor-pointer rounded-md border border-paper-line bg-paper-soft/40 px-3 py-2.5"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value={NEW_CATEGORY_VALUE}>+ New category</option>
            </select>
            {category === NEW_CATEGORY_VALUE && (
              <input
                type="text"
                autoFocus
                placeholder="New category name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="mt-2 w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
              />
            )}
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium text-ink-700 mb-1.5">
            Caption (optional)
          </label>
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="e.g. Annual Day celebrations 2026"
            className="w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
          />
        </div>

        {uploadError && <p className="text-sm text-maroon-600 mt-4">{uploadError}</p>}

        <button
          type="submit"
          disabled={uploading}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-8 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors disabled:opacity-60"
        >
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <UploadCloud size={16} />}
          Upload
        </button>
      </form>

      <h2 className="font-display text-xl font-semibold text-navy-950 mb-6">
        Uploaded Photos {items.length > 0 && `(${items.length})`}
      </h2>

      {loading ? (
        <p className="text-ink-500 text-sm">Loading gallery…</p>
      ) : loadError ? (
        <p className="text-sm text-maroon-600">{loadError}</p>
      ) : items.length === 0 ? (
        <p className="text-ink-500 text-sm">No photos uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-md overflow-hidden bg-navy-50 border border-paper-line"
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-navy-900/25">
                  <ImageIcon size={28} />
                </div>
              )}
              <span className="absolute inset-x-0 bottom-0 bg-navy-950/70 text-white text-[11px] py-1.5 px-2">
                {item.category}
              </span>

              <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => startEdit(item)}
                  aria-label="Edit photo"
                  className="h-8 w-8 rounded-full bg-white/90 text-navy-900 flex items-center justify-center hover:bg-white"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  disabled={deletingId === item.id}
                  aria-label="Delete photo"
                  className="h-8 w-8 rounded-full bg-white/90 text-maroon-600 flex items-center justify-center hover:bg-white disabled:opacity-60"
                >
                  {deletingId === item.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              </div>

              {editingId === item.id && (
                <div className="absolute inset-0 bg-navy-950/90 p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-white/80 uppercase tracking-wide">
                      Edit Photo
                    </span>
                    <button
                      onClick={cancelEdit}
                      aria-label="Cancel edit"
                      className="text-white/70 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full rounded-sm border border-white/20 bg-white/10 text-white px-2 py-1.5 text-xs outline-none focus:border-gold-400"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c} className="text-ink-900">
                        {c}
                      </option>
                    ))}
                    <option value={NEW_CATEGORY_VALUE} className="text-ink-900">
                      + New category
                    </option>
                  </select>
                  {editCategory === NEW_CATEGORY_VALUE && (
                    <input
                      type="text"
                      autoFocus
                      placeholder="New category name"
                      value={editNewCategory}
                      onChange={(e) => setEditNewCategory(e.target.value)}
                      className="w-full rounded-sm border border-white/20 bg-white/10 text-white placeholder:text-white/40 px-2 py-1.5 text-xs outline-none focus:border-gold-400"
                    />
                  )}

                  <input
                    type="text"
                    placeholder="Caption"
                    value={editCaption}
                    onChange={(e) => setEditCaption(e.target.value)}
                    className="w-full rounded-sm border border-white/20 bg-white/10 text-white placeholder:text-white/40 px-2 py-1.5 text-xs outline-none focus:border-gold-400"
                  />

                  {editError && <p className="text-[11px] text-gold-300">{editError}</p>}

                  <button
                    onClick={() => handleSaveEdit(item.id)}
                    disabled={editSaving}
                    className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-sm bg-gold-500 text-navy-950 py-1.5 text-xs font-semibold hover:bg-gold-400 transition-colors disabled:opacity-60"
                  >
                    {editSaving && <Loader2 size={12} className="animate-spin" />}
                    Save
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
