import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery — The Terrace, The Coffee, The Plates",
  description:
    "A look around Feels in Rugando, Kigali: latte art, the green terrace, candlelit dinners and plates from our fusion kitchen.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-14">
      <h1 className="font-display text-4xl sm:text-5xl">Gallery</h1>
      <p className="mt-3 max-w-xl text-lg text-text-muted">
        Slip into serenity — mornings with latte art, golden-hour juices, and
        the terrace glowing after dark.
      </p>
      <div className="mt-8">
        <GalleryGrid />
      </div>
    </div>
  );
}
