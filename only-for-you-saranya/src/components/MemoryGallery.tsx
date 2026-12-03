import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  ImagePlus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { loveConfig } from "../config/loveConfig";

interface MemoryItem {
  id: string;
  src: string | null;
  caption: string;
  dateLabel: string;
  promptHint: string;
  rotation: number;
  isCustom?: boolean;
}

const STORAGE_KEY_GALLERY = "saranya_memory_gallery_v2";

function resizeImageToDataUrl(file: File, maxDim = 1080): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function MemoryGallery() {
  const [memories, setMemories] = useState<MemoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GALLERY);
      if (saved) {
        const parsed = JSON.parse(saved) as MemoryItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to config defaults
    }
    return loveConfig.gallery.initialSlots.map((slot) => ({ ...slot }));
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCaption, setEditCaption] = useState("");
  const [editDate, setEditDate] = useState("");
  const [uploadTargetId, setUploadTargetId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GALLERY, JSON.stringify(memories));
    } catch {
      // Ignore quota exceeded gracefully
    }
  }, [memories]);

  const triggerUploadFor = (targetId: string | null) => {
    setUploadTargetId(targetId);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      if (uploadTargetId) {
        setMemories((prev) =>
          prev.map((m) => (m.id === uploadTargetId ? { ...m, src: dataUrl } : m))
        );
      } else {
        const newMemory: MemoryItem = {
          id: `custom-${Date.now()}`,
          src: dataUrl,
          caption: "Our precious moment ❤️",
          dateLabel: "03 Dec 2026",
          promptHint: "",
          rotation: memories.length % 2 === 0 ? -1.8 : 1.6,
          isCustom: true,
        };
        setMemories((prev) => [...prev, newMemory]);
      }
    } catch {
      // Ignore invalid image error
    }
    setUploadTargetId(null);
  };

  const startEditing = (item: MemoryItem) => {
    setEditingId(item.id);
    setEditCaption(item.caption);
    setEditDate(item.dateLabel);
  };

  const saveEdit = (id: string) => {
    setMemories((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, caption: editCaption.trim() || m.caption, dateLabel: editDate.trim() || m.dateLabel }
          : m
      )
    );
    setEditingId(null);
  };

  const removePhoto = (item: MemoryItem) => {
    if (item.isCustom) {
      setMemories((prev) => prev.filter((m) => m.id !== item.id));
    } else {
      setMemories((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, src: null } : m))
      );
    }
  };

  const photosOnly = memories.filter((m) => Boolean(m.src));
  const activeLightboxItem =
    lightboxIndex !== null && photosOnly[lightboxIndex] ? photosOnly[lightboxIndex] : null;

  return (
    <section id="memory-gallery" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-rose-200">
            <Camera className="h-3.5 w-3.5 text-rose-400" />
            Our Polaroid Album
          </span>
          <h2 className="font-serif-editorial mt-4 text-4xl font-semibold text-champagne sm:text-5xl">
            {loveConfig.gallery.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100/75 sm:text-base">
            {loveConfig.gallery.subheading}
          </p>

          <div className="mt-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => triggerUploadFor(null)}
              className="inline-flex items-center gap-2 rounded-full border border-[#e6b8a2]/40 bg-gradient-to-r from-[#5b0e2d]/80 to-rose-700/70 px-5 py-2.5 text-xs font-semibold tracking-wider text-rose-50 shadow-lg transition hover:scale-[1.03] hover:from-rose-700 hover:to-rose-500 sm:text-sm"
            >
              <ImagePlus className="h-4 w-4 text-[#f6d8cc]" />
              Add New Polaroid Memory
            </button>
          </div>
        </motion.div>

        {/* Polaroid Grid */}
        <div className="mt-14 flex flex-wrap justify-center gap-8">
          {memories.map((item, idx) => {
            const photoIdx = photosOnly.findIndex((p) => p.id === item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                whileHover={{ rotate: 0, y: -6 }}
                style={{ rotate: `${item.rotation}deg` }}
                className="polaroid-paper group relative w-full max-w-[320px] sm:w-[300px] rounded-xl p-3.5 pb-5 text-[#2d1620] transition-transform duration-300"
              >
                {/* Decorative rose-gold tape on top */}
                <div className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-sm bg-[#e6b8a2]/55 backdrop-blur-sm shadow-sm" />

                {/* Photo frame */}
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-md bg-[#180a12]">
                  {item.src ? (
                    <>
                      <img
                        src={item.src}
                        alt={item.caption}
                        onClick={() => setLightboxIndex(photoIdx)}
                        className="h-full w-full cursor-pointer object-cover transition duration-500 group-hover:scale-105"
                      />
                      {/* Subtle floating heart overlay on hover */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition group-hover:opacity-100">
                        <span className="rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-rose-100 backdrop-blur-sm">
                          Tap to view full screen ❤️
                        </span>
                      </div>
                      <div className="absolute right-2 top-2 flex gap-1.5 opacity-90 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => triggerUploadFor(item.id)}
                          title="Replace photo"
                          className="rounded-full bg-black/65 p-1.5 text-rose-100 backdrop-blur-sm transition hover:bg-rose-600"
                        >
                          <Camera className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removePhoto(item)}
                          title="Remove photo"
                          className="rounded-full bg-black/65 p-1.5 text-rose-100 backdrop-blur-sm transition hover:bg-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => triggerUploadFor(item.id)}
                      className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-[#e6b8a2]/40 bg-gradient-to-br from-[#230b18] to-[#0f060b] p-5 text-center transition hover:border-rose-400/70"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15 text-rose-300">
                        <ImagePlus className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-serif-editorial text-lg font-semibold text-rose-100">
                          Upload Real Photo
                        </p>
                        <p className="mt-1 text-xs text-rose-200/65">
                          {item.promptHint || "Tap to choose from your gallery"}
                        </p>
                      </div>
                    </button>
                  )}
                </div>

                {/* Caption & Date */}
                <div className="mt-4 px-1">
                  {editingId === item.id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        className="w-full rounded border border-rose-300 bg-white px-2 py-1 text-sm text-[#2d1620] focus:outline-none"
                        placeholder="Caption..."
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          className="w-full rounded border border-rose-300 bg-white px-2 py-1 text-xs text-[#2d1620] focus:outline-none"
                          placeholder="Date..."
                        />
                        <button
                          type="button"
                          onClick={() => saveEdit(item.id)}
                          className="rounded bg-[#7f1d3a] px-2.5 py-1 text-xs font-medium text-white"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-note text-2xl font-semibold leading-snug text-[#431226]">
                          {item.caption}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#881337]/70">
                          {item.dateLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => startEditing(item)}
                        aria-label="Edit caption"
                        className="mt-1 rounded-full p-1 text-[#881337]/50 transition hover:bg-rose-100 hover:text-[#881337]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && activeLightboxItem.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Subtle floating hearts inside lightbox */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {[15, 35, 65, 85].map((leftPos, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-6 text-rose-400/40"
                  style={{ left: `${leftPos}%` }}
                  animate={{ y: [0, -260], opacity: [0, 0.7, 0] }}
                  transition={{ duration: 4.5 + i, repeat: Infinity, delay: i * 0.7 }}
                >
                  <Heart className="h-5 w-5 fill-rose-500/40" />
                </motion.div>
              ))}
            </div>

            <div
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo"
                className="absolute -top-11 right-0 rounded-full border border-rose-200/20 bg-white/10 p-2 text-rose-100 transition hover:bg-rose-600"
              >
                <X className="h-5 w-5" />
              </button>

              <motion.img
                key={activeLightboxItem.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                src={activeLightboxItem.src}
                alt={activeLightboxItem.caption}
                className="max-h-[72vh] w-auto rounded-2xl border border-[#e6b8a2]/30 object-contain shadow-2xl"
              />

              <div className="mt-4 text-center">
                <p className="font-handwritten text-3xl text-rose-gold sm:text-4xl">
                  {activeLightboxItem.caption}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-rose-200/70">
                  {activeLightboxItem.dateLabel}
                </p>
              </div>

              {photosOnly.length > 1 && lightboxIndex !== null && (
                <div className="mt-4 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + photosOnly.length) % photosOnly.length)
                    }
                    className="rounded-full border border-rose-200/25 bg-white/10 p-2 text-rose-100 transition hover:bg-rose-600"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="text-xs text-rose-200/70">
                    {lightboxIndex + 1} / {photosOnly.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % photosOnly.length)}
                    className="rounded-full border border-rose-200/25 bg-white/10 p-2 text-rose-100 transition hover:bg-rose-600"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
