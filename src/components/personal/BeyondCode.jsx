import { Camera, Mountain, Footprints, HandHeart } from "lucide-react";
import { intro, photoSlots, philosophy } from "@/data/personal";
const icons = [Camera, Mountain, Footprints, HandHeart];
export default function BeyondCode() {
  return (
    <>
      <p className="max-w-xl">{intro}</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {photoSlots.map(({ label, title, caption }, index) => {
          const Icon = icons[index];
          return (
            <article key={label} className="border border-line p-5">
              <Icon className="text-acc mb-3" aria-hidden="true" />
              <p className="font-mono text-xs text-mute">{label}</p>
              <h3 className="mt-2">{title}</h3>
              <p className="text-sm text-mute mt-2">{caption}</p>
            </article>
          );
        })}
      </div>
      <p className="mt-6 font-mono text-sm text-acc">{philosophy}</p>
    </>
  );
}
