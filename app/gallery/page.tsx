import type { Metadata } from "next";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Official recovered artwork from the world of Kcaleb.",
};

export default function GalleryPage() {
  return (
    <div className="pt-24">
      <div className="px-6 pt-16 text-center lg:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
          Visual Record
        </span>
        <h1 className="mt-4 font-display text-5xl text-bone">Gallery</h1>
      </div>
      <Gallery />
    </div>
  );
}
