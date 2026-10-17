import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GalleryItem } from "@/data/media";

export function PortfolioGallery({ items, kind }: { items: GalleryItem[]; kind: "design" | "photo" }) {
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? undefined : items[selected];
  const move = (step: number) => setSelected((index) => index === null ? null : (index + step + items.length) % items.length);
  return (
    <>
      <div className={`grid gap-6 ${kind === "design" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
        {items.map((item) => (
          <figure key={item.title} className="overflow-hidden rounded-lg bg-card border border-border shadow-card">
            <Button variant="ghost" className={`block h-auto w-full p-0 rounded-none overflow-hidden ${kind === "design" ? "aspect-square" : "aspect-[4/3]"}`} onClick={() => setSelected(items.indexOf(item))} aria-label={`View ${item.title}`}>
              <img src={item.image} alt={item.title} loading="lazy" className={`w-full h-full ${kind === "design" ? "object-contain" : "object-cover"} transition-transform duration-300 hover:scale-[1.02]`} />
            </Button>
            <figcaption className="p-4"><p className="font-semibold text-foreground">{item.title}</p><p className="text-sm text-muted-foreground mt-1">{item.caption}</p></figcaption>
          </figure>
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