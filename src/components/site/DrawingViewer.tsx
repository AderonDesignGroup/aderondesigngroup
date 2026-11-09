import { useCallback, useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Drawing } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** Responsive drawing gallery with a fullscreen, keyboard-navigable viewer. */
export function DrawingGallery({ drawings, projectTitle }: { drawings: Drawing[]; projectTitle: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {drawings.map((d, i) => (
          <li key={d.src} className={cn(i === 0 && drawings.length > 2 && "sm:col-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full text-left"
              aria-label={`Open drawing: ${d.title}`}
            >
              <figure className="corner-marks overflow-hidden border border-border bg-background transition-shadow group-hover:shadow-lift">
                <div className="relative flex aspect-[16/10] items-center justify-center bg-background p-3 sm:p-5">
                  <img
                    src={d.src}
                    alt={d.alt}
                    width={d.w}
                    height={d.h}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-sm bg-ink text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
                  <span className="text-sm font-medium text-foreground">{d.title}</span>
                  <span className="font-mono text-[0.7rem] text-muted-foreground">
                    SHT {String(i + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            </button>
          </li>
        ))}
      </ul>
      <DrawingLightbox
        drawings={drawings}
        index={index}
        onIndex={setIndex}
        title={projectTitle}
      />
    </>
  );
}

export function DrawingLightbox({
  drawings,
  index,
  onIndex,
  title,
}: {
  drawings: Drawing[];
  index: number | null;
  onIndex: (i: number | null) => void;
  title: string;
}) {
  const [zoom, setZoom] = useState(false);
  const open = index !== null;
  const d = index !== null ? drawings[index] : null;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setZoom(false);
      onIndex((index + delta + drawings.length) % drawings.length);
    },
    [index, drawings.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          setZoom(false);
          onIndex(null);
        }
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/95 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed inset-0 z-50 flex flex-col text-ink-foreground focus:outline-none">
          <div className="flex items-center justify-between gap-3 border-b border-ink-border px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <DialogPrimitive.Title className="truncate text-sm font-semibold sm:text-base">
                {d?.title}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="truncate text-xs text-ink-muted">
                {title} · {index !== null ? index + 1 : 0} / {drawings.length}
              </DialogPrimitive.Description>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                className="grid h-10 w-10 place-items-center rounded-sm hover:bg-ink-foreground/10"
                aria-label={zoom ? "Fit drawing to screen" : "Zoom to full size"}
              >
                {zoom ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
              </button>
              <DialogPrimitive.Close
                className="grid h-10 w-10 place-items-center rounded-sm hover:bg-ink-foreground/10"
                aria-label="Close viewer"
              >
                <X className="h-5 w-5" />
              </DialogPrimitive.Close>
            </div>
          </div>
          <div className={cn("relative flex-1", zoom ? "overflow-auto" : "overflow-hidden")}>
            {d && (
              <div
                className={cn(
                  "flex min-h-full items-center justify-center p-3 sm:p-8",
                  zoom && "min-w-max",
                )}
              >
                <img
                  src={d.src}
                  alt={d.alt}
                  width={d.w}
                  height={d.h}
                  onClick={() => setZoom((z) => !z)}
                  className={cn(
                    "rounded-sm bg-background shadow-lift",
                    zoom ? "max-w-none cursor-zoom-out" : "max-h-[calc(100dvh-9rem)] max-w-full cursor-zoom-in object-contain",
                  )}
                />
              </div>
            )}
            {drawings.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-sm bg-ink/80 hover:bg-royal sm:left-4"
                  aria-label="Previous drawing"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-sm bg-ink/80 hover:bg-royal sm:right-4"
                  aria-label="Next drawing"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
