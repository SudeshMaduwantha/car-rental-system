"use client";

import { useState, useRef, useCallback } from "react";

interface Props {
  initialImages?: string[];
  /** Hidden input name — parent form reads this as JSON array */
  name?: string;
}

export default function MultiImageUpload({ initialImages = [], name = "images" }: Props) {
  const [images, setImages] = useState<string[]>(initialImages);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File) {
    if (!file.type.startsWith("image/")) { setError("Image files only."); return; }
    setUploading(true); setError("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url) setImages((prev) => [...prev, data.url as string]);
      else setError("Upload failed.");
    } catch { setError("Upload failed."); }
    finally { setUploading(false); }
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    Array.from(e.dataTransfer.files).forEach((f) => uploadFile(f));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function remove(idx: number) {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  }

  function move(from: number, to: number) {
    setImages((prev) => {
      const arr = [...prev];
      const [item] = arr.splice(from, 1);
      arr.splice(to, 0, item);
      return arr;
    });
  }

  return (
    <div className="space-y-3">
      {/* Hidden input — stores JSON array for form submission */}
      <input type="hidden" name={name} value={JSON.stringify(images)} />

      {/* Thumbnails */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {images.map((img, i) => (
            <div key={img + i} className="relative group w-24 h-20 rounded-xl overflow-hidden border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                {i > 0 && (
                  <button type="button" onClick={() => move(i, i - 1)}
                    title="Move left"
                    className="bg-white/80 hover:bg-white rounded-full w-6 h-6 text-xs flex items-center justify-center">
                    ←
                  </button>
                )}
                <button type="button" onClick={() => remove(i)}
                  title="Remove"
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center font-bold">
                  ✕
                </button>
                {i < images.length - 1 && (
                  <button type="button" onClick={() => move(i, i + 1)}
                    title="Move right"
                    className="bg-white/80 hover:bg-white rounded-full w-6 h-6 text-xs flex items-center justify-center">
                    →
                  </button>
                )}
              </div>
              {i === 0 && (
                <div className="absolute top-1 left-1 bg-blue-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md leading-none">
                  Main
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden"
        onChange={(e) => Array.from(e.target.files || []).forEach((f) => uploadFile(f))} />

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`w-full border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all select-none ${
          dragOver ? "border-blue-500 bg-blue-50 scale-[1.01]" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"
        }`}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-2 text-blue-500">
            <div className="w-7 h-7 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm font-semibold">Uploading...</span>
          </div>
        ) : (
          <>
            <div className="text-3xl mb-2">{dragOver ? "📂" : "🖼️"}</div>
            <p className="text-sm font-bold text-gray-700">
              {images.length === 0 ? "Drag & drop images here" : "Add more images"}
            </p>
            <p className="text-xs text-gray-400 mt-1">or click to browse • multiple files supported</p>
          </>
        )}
      </div>

      {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}
      {images.length > 0 && (
        <p className="text-xs text-gray-400">
          First image is the <strong>main photo</strong>. Hover thumbnails to reorder or remove.
        </p>
      )}
    </div>
  );
}
