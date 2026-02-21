"use client";

interface CarImageProps {
  src: string | null;
  name: string;
  brand?: string;
  className?: string;
  fallbackEmoji?: string;
}

export default function CarImage({ src, name, brand, className = "w-full h-full object-cover", fallbackEmoji }: CarImageProps) {
  // car.name already contains the brand in DB (e.g. "Nissan Leaf")
  // try src first → then name.png (e.g. "Nissan Leaf.png") → hide on final fail
  const localFallback = `/car-images/${name}.png`;
  const imgSrc = src || localFallback;

  // brand is kept in props for future use but name already includes it
  void brand;

  return (
    <>
      {fallbackEmoji && (
        <span className="absolute inset-0 flex items-center justify-center text-6xl opacity-80 select-none pointer-events-none">
          {fallbackEmoji}
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgSrc}
        alt={name}
        className={`absolute inset-0 ${className}`}
        onError={(e) => {
          const el = e.currentTarget as HTMLImageElement;
          if (imgSrc !== localFallback && !el.src.endsWith(encodeURIComponent(name) + ".png") && !el.src.endsWith(name + ".png")) {
            el.src = localFallback;
          } else {
            el.style.display = "none";
          }
        }}
      />
    </>
  );
}


