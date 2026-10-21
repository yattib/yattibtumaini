import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GalleryItem } from "@/data/media";

/**
 * Masonry gallery in the style of a photo stream: plain images packed in
 * columns, no cards, no captions, no hover animation. Clicking an image
 * opens a lightbox with prev/next navigation.
 */
export function PortfolioGallery({ items }: { items: GalleryItem[]; kind?: "design" | "photo" }) {
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? undefined : items[selected];
  const move = (step: number) => setSelected((index) => index === null ? null : (index + step + items.length) % items.length);
  return (
    <>
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 [&>button]:mb-3">
        {items.map((item, index) => (
          <Button
            key={item.photoId ?? item.image}
            variant="ghost"
            type="button"
            onClick={() => setSelected(index)}
            aria-label={`View ${item.title}`}
            className="block w-full h-auto p-0 break-inside-avoid overflow-hidden rounded-md cursor-pointer hover:bg-transparent"
          >
            <img src={item.image} alt={item.title} width={item.width} height={item.height} loading="lazy" className="w-full h-auto block" />
          </Button>
        ))}
      </div>
      <Dialog open={current !== undefined} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-w-4xl w-[calc(100%-2rem)] p-4 sm:p-6" onKeyDown={(event) => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }}>
          <DialogTitle className="pr-8">{current?.title}</DialogTitle>
          <DialogDescription>{current?.caption}</DialogDescription>
          {current && <img src={current.image} alt={current.title} className="w-full h-[60vh] object-contain" />}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous image"><ArrowLeft /></Button>
            <span className="text-sm text-muted-foreground">{selected === null ? 0 : selected + 1} / {items.length}</span>
            <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next image"><ArrowRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
