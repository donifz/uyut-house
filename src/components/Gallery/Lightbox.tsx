"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useState } from "react";

export type GalleryItem = { src: StaticImageData; alt: string; caption: string };

/** Bento photo grid; a tap opens the photo full screen with arrows, swipe-free keyboard support. */
const Lightbox = ({ items, closeLabel }: { items: GalleryItem[]; closeLabel: string }) => {
    const [open, setOpen] = useState<number | null>(null);
    const close = useCallback(() => setOpen(null), []);
    const step = useCallback(
        (dir: number) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
        [items.length],
    );

    useEffect(() => {
        if (open === null) return;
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
    }, [open, close, step]);

    return (
        <>
            <div className="grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
                {items.map((item, index) => (
                    <button
                        key={item.caption}
                        type="button"
                        onClick={() => setOpen(index)}
                        className={`reveal group relative overflow-hidden rounded-[24px] bg-[#e9e1d5] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f4c27d] ${
                            index === 0 ? "col-span-2 row-span-2" : ""
                        }`}
                    >
                        <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            placeholder="blur"
                            sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                            className="object-cover transition duration-700 group-hover:scale-[1.06]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-[#0f2a24]/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                        <span className="absolute bottom-3 left-4 right-4 text-[14px] font-semibold text-white md:bottom-4 md:text-[15px]">
                            {item.caption}
                        </span>
                    </button>
                ))}
            </div>

            {open !== null && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08150f]/[0.94] p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-label={items[open].caption}
                    onClick={close}
                >
                    <div className="relative h-[78vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
                        <Image src={items[open].src} alt={items[open].alt} fill sizes="100vw" className="object-contain" />
                    </div>
                    <p className="absolute bottom-6 left-0 right-0 text-center text-[15px] font-semibold text-white/85">
                        {items[open].caption} · {open + 1}/{items.length}
                    </p>
                    <button
                        type="button"
                        onClick={close}
                        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[26px] text-white transition hover:bg-white/20"
                        aria-label={closeLabel}
                    >
                        ×
                    </button>
                    {[-1, 1].map((dir) => (
                        <button
                            key={dir}
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                step(dir);
                            }}
                            className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-[24px] text-white transition hover:bg-white/20 ${
                                dir < 0 ? "left-3 md:left-6" : "right-3 md:right-6"
                            }`}
                            aria-label={dir < 0 ? "←" : "→"}
                        >
                            {dir < 0 ? "‹" : "›"}
                        </button>
                    ))}
                </div>
            )}
        </>
    );
};

export default Lightbox;
