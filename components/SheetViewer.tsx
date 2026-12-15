"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/content/copy";

type Cell = string | { t: string; f?: string; c?: string; b?: 1 };
interface Sheet { name: string; rtl: boolean; widths: number[]; head: number; rows: Cell[][] }
interface Props { file: string; lang: Lang; loadingText: string; errorText: string; chartsNote: string }

const text = (c: Cell) => (typeof c === "string" ? c : c.t);

function dark(hex: string) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
}

function style(c: Cell): React.CSSProperties | undefined {
  if (typeof c === "string") return undefined;
  const s: React.CSSProperties = {};
  if (c.f) {
    s.background = `#${c.f}`;
    s.color = dark(c.f) ? "#FFFFFF" : "#1B2A2E";
  } else if (c.c && c.c !== "0F1C20") {
    s.color = `#${c.c}`;
  }
  if (c.b) s.fontWeight = 600;
  return s;
}

export default function SheetViewer({ file, lang, loadingText, errorText, chartsNote }: Props) {
  const [sheets, setSheets] = useState<Sheet[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let live = true;
    fetch(file.replace(/\.xlsx$/, ".json"))
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => live && setSheets(d.sheets))
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [file]);

  // Show the sheets written in the page language; a workbook keeps Arabic and English sheets side by side.
  const shown = useMemo(() => {
    if (!sheets) return [];
    const mine = sheets.filter((s) => s.rtl === (lang === "ar"));
    return mine.length ? mine : sheets;
  }, [sheets, lang]);

  if (failed) return <p className="py-10 text-center text-muted">{errorText}</p>;
  if (!sheets) return <p className="py-10 text-center text-muted">{loadingText}</p>;

  const sheet = shown[Math.min(active, shown.length - 1)];
  const dir = sheet.rtl ? "rtl" : "ltr";
  const top = sheet.head > 0 ? sheet.rows.slice(0, sheet.head - 1).filter((r) => r.some((c) => text(c))) : [];
  const header = sheet.head > 0 ? sheet.rows[sheet.head - 1] : null;
  const body = sheet.head > 0 ? sheet.rows.slice(sheet.head) : sheet.rows;
  const singleColumn = sheet.widths.length <= 1;

  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_1fr]">
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-line bg-surface px-3 pt-2" dir={dir}>
        {shown.map((s, i) => (
          <button
            key={s.name}
            role="tab"
            type="button"
            aria-selected={s === sheet}
            onClick={() => setActive(i)}
            className={`whitespace-nowrap rounded-t-md border border-b-0 px-3 py-1.5 text-[13px] font-semibold ${
              s === sheet ? "border-line bg-bg text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="min-h-0 overflow-auto bg-bg p-4" dir={dir}>
        {top.map((r, i) => (
          <p key={i} className={`m-0 ${i === 0 ? "text-lg font-semibold text-accent" : "mt-1 text-[12px] text-muted"}`}>
            {r.map(text).filter(Boolean).join("  ")}
          </p>
        ))}

        {singleColumn ? (
          <div className="mt-2 grid max-w-[900px] gap-1.5">
            {body.map((r, i) => {
              const c = r[0];
              const t = c === undefined ? "" : text(c);
              if (!t) return <div key={i} className="h-2" />;
              const s = style(c);
              const big = typeof c !== "string" && c.b;
              return <p key={i} className={`m-0 ${big ? "mt-2 font-semibold text-accent" : "text-[14px] leading-relaxed text-ink"}`} style={big ? undefined : s}>{t}</p>;
            })}
          </div>
        ) : (
          <table
            className="mt-3 border-collapse text-[12px] leading-snug"
            style={{ tableLayout: "fixed", width: sheet.widths.reduce((a, w) => a + Math.max(w, 6) * 7, 0) }}
          >
            <colgroup>
              {sheet.widths.map((w, i) => <col key={i} style={{ width: `${Math.max(w, 6) * 7}px` }} />)}
            </colgroup>
            {header && (
              <thead>
                <tr>
                  {header.map((c, i) => (
                    <th key={i} className="sticky top-[-16px] z-10 border border-line bg-accent px-2 py-1.5 text-start align-bottom font-semibold text-white" style={style(c)}>
                      {text(c)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {body.map((r, i) => (
                <tr key={i} className="odd:bg-surface">
                  {sheet.widths.map((_, j) => {
                    const c = r[j] ?? "";
                    return (
                      <td key={j} className="border border-line px-2 py-1.5 align-top text-ink" style={style(c)}>
                        {text(c)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="mt-4 text-[12px] text-muted">{chartsNote}</p>
      </div>
    </div>
  );
}
