"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { galleryImages, type SiteImage } from "@/data/images";

/** Responsive photo grid with an accessible lightbox. */
export default function GalleryGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) =>
        i === null ? null : (i + dir + galleryImages.length) % galleryImages.length
      ),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const current: SiteImage | null = openIndex === null ? null : galleryImages[openIndex];

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 [&>li]:mb-3">
        {galleryImages.map((img, i) => (
          <li key={img.path} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="block w-full overflow-hidden rounded-2xl"
              aria-label={`View photo: ${img.alt}`}
            >
              <Image
                src={img.path}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B100B]/95 p-4"
          onClick={close}
        >
          <div className="relative max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.path}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <p className="mt-3 text-center text-sm text-[#F6F1EA]/90">{current.alt}</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F6F1EA]/60 text-2xl text-[#F6F1EA] hover:border-[#F6F1EA]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="flex min-h-12 items-center rounded-full border-2 border-[#F6F1EA]/60 px-6 font-semibold text-[#F6F1EA] hover:border-[#F6F1EA]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F6F1EA]/60 text-2xl text-[#F6F1EA] hover:border-[#F6F1EA]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
