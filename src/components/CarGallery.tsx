"use client";

import { useState } from "react";

interface Props {
  images: string[];
  name: string;
}

export default function CarGallery({ images, name }: Props) {
  const [active, setActive] = useState(0);
  const [mainError, setMainError] = useState(false);

  // car.name already = "Nissan Leaf" etc., so this matches the local file
  const localFallback = `/car-images/${name}.png`;

  if (images.length === 0) {
    return (
      <div className="relative h-56 sm:h-72 md:h-96 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl flex items-center justify-center shadow-lg overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={localFallback}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
        <span className="relative z-10 text-white font-bold text-xl sm:text-2xl drop-shadow-lg px-4 text-center">{name}</span>
      </div>
    );
  }

  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);
  const next = () => setActive((i) => (i + 1) % images.length);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative h-56 sm:h-72 md:h-96 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl overflow-hidden shadow-lg group">
        {/* Gradient placeholder always behind */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-xl sm:text-2xl drop-shadow-lg px-4 text-center">{name}</span>
        </div>
        {!mainError && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={images[active]}
            alt={`${name} – photo ${active + 1}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
            onError={() => {
              // Try local fallback on error
              if (images[active] !== localFallback) {
                (document.querySelector(`[data-gallery-main]`) as HTMLImageElement | null)?.setAttribute("src", localFallback);
              } else {
                setMainError(true);
              }
            }}
            data-gallery-main
          />
        )}

        {/* Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm z-10"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm z-10"
            >
              ›
            </button>
          </>
        )}

        {/* Counter badge */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full z-10">
            {active + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); setMainError(false); }}
              className={`shrink-0 w-16 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                i === active ? "border-blue-500 scale-105" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

