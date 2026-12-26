"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pdf.worker.min.mjs`;

interface Props { file: string; loadingText: string; errorText: string; pageLabel: string }

const A4 = 297 / 210;

/** Draws a page only once it is near the viewport, so long reports open quickly on a phone. */
function LazyPage({ n, width, root, label }: { n: number; width: number; root: React.RefObject<HTMLDivElement | null>; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(n <= 2);

  useEffect(() => {
    if (near || !box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { root: root.current, rootMargin: "1200px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near, root]);

  return (
    <div ref={box} role="group" aria-label={label} style={{ width, minHeight: width * A4 }} className="bg-surface shadow-sm">
      {near && <Page pageNumber={n} width={width} renderAnnotationLayer={false} />}
    </div>
  );
}

export default function PdfViewer({ file, loadingText, errorText, pageLabel }: Props) {
  const [pages, setPages] = useState(0);
  const [width, setWidth] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.min(Math.floor(entry.contentRect.width), 860)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} tabIndex={0} aria-busy={pages === 0} className="h-full overflow-auto bg-bg p-4" dir="ltr">
      <Document
        file={file}
        onLoadSuccess={({ numPages }) => setPages(numPages)}
        loading={<p className="py-10 text-center text-muted">{loadingText}</p>}
        error={<p role="alert" className="py-10 text-center text-muted">{errorText}</p>}
        className="grid justify-items-center gap-4"
      >
        {width > 0 && Array.from({ length: pages }, (_, i) => (
          <LazyPage key={i} n={i + 1} width={width} root={box} label={`${pageLabel} ${i + 1}`} />
        ))}
      </Document>
    </div>
  );
}
