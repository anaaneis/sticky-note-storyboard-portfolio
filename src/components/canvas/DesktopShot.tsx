import { ImagePlus } from "lucide-react";

export function DesktopShot({ label, img }: { label: string; img?: string | undefined }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-lg border-2 border-ink bg-ink p-2 shadow-sticky">
        <div aria-hidden="true" className="mb-2 flex items-center gap-1.5 px-1 py-1">
          <span className="size-2 rounded-full bg-sticky-pink" />
          <span className="size-2 rounded-full bg-sticky-yellow" />
          <span className="size-2 rounded-full bg-sticky-green" />
          <span className="mx-auto h-2 w-1/2 rounded-sm bg-card/20" />
        </div>
        <div className="grid aspect-video place-items-center overflow-hidden rounded-sm bg-card">
          {img ? <img src={img} alt={label} loading="lazy" className="size-full object-contain" /> : <span className="flex flex-col items-center gap-2 p-4 text-center text-muted-foreground"><ImagePlus className="size-6" aria-hidden="true" /><span className="font-hand text-xl">{label}</span><span className="text-xs">screenshot here</span></span>}
        </div>
      </div>
      <div aria-hidden="true" className="mx-auto h-5 w-1/6 bg-ink" />
      <div aria-hidden="true" className="mx-auto h-2 w-1/3 rounded-t-md bg-ink shadow-sticky" />
      <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

