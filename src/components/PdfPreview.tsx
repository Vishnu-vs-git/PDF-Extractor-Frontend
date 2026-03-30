import { useEffect, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = worker;

interface Props {
  url: string;
  selectedPages: number[];
  onSelectPages: (pages: number[]) => void;
}

export default function PdfPreview({ url, selectedPages, onSelectPages }: Props) {
  const [pages, setPages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPdf = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        const buffer = await response.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
        const images: string[] = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d")!;
          canvas.height = viewport.height;
          canvas.width = viewport.width;
          await page.render({ canvas, canvasContext: context, viewport }).promise;
          images.push(canvas.toDataURL());
        }

        setPages(images);
      } catch (err) {
        console.error("PDF LOAD ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    loadPdf();
  }, [url]);

  const togglePage = (page: number) => {
    const updated = selectedPages.includes(page)
      ? selectedPages.filter((p) => p !== page)
      : [...selectedPages, page];
    onSelectPages(updated);
  };

  /* ── Loading state ── */
  if (loading) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 py-16"
        style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}
      >
        {/* Animated rings */}
        <div className="relative w-12 h-12">
          <div
            className="absolute inset-0 rounded-full animate-spin"
            style={{
              border: "2px solid transparent",
              borderTopColor: "rgba(99,102,241,0.8)",
              borderRightColor: "rgba(139,92,246,0.4)",
            }}
          />
          <div
            className="absolute inset-2 rounded-full animate-spin"
            style={{
              border: "2px solid transparent",
              borderTopColor: "rgba(139,92,246,0.6)",
              animationDirection: "reverse",
              animationDuration: "0.8s",
            }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(165,180,252,0.7)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
        </div>

        <div className="text-center">
          <p
            style={{
              fontSize: "13px",
              color: "rgba(148,163,184,0.7)",
              letterSpacing: "0.01em",
            }}
          >
            Rendering pages…
          </p>
          <p
            style={{
              fontSize: "11px",
              color: "rgba(100,116,139,0.5)",
              marginTop: "2px",
              fontFamily: "'SF Mono', monospace",
            }}
          >
            processing document
          </p>
        </div>
      </div>
    );
  }

  /* ── Page grid ── */
  return (
    <div
      className="p-4"
      style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}
    >
      {/* Meta row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span
            style={{
              fontSize: "10px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(99,102,241,0.55)",
              fontFamily: "'SF Mono', monospace",
            }}
          >
            {pages.length} page{pages.length !== 1 ? "s" : ""}
          </span>
        </div>
        {selectedPages.length > 0 && (
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(99,102,241,0.12)",
              border: "1px solid rgba(99,102,241,0.25)",
              color: "rgba(165,180,252,0.85)",
              fontFamily: "'SF Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.05em",
            }}
          >
            {selectedPages.length} selected
          </span>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {pages.map((img, index) => {
          const pageNum = index + 1;
          const isSelected = selectedPages.includes(pageNum);
          const order = selectedPages.indexOf(pageNum) + 1;

          return (
            <div
              key={index}
              onClick={() => togglePage(pageNum)}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              style={{
                border: isSelected
                  ? "1.5px solid rgba(99,102,241,0.6)"
                  : "1.5px solid rgba(255,255,255,0.06)",
                boxShadow: isSelected
                  ? "0 0 0 1px rgba(99,102,241,0.15), 0 8px 24px rgba(99,102,241,0.15)"
                  : "0 2px 12px rgba(0,0,0,0.3)",
                transform: isSelected ? "scale(1.03)" : "scale(1)",
                transition: "all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)",
                background: "#0a0a1c",
              }}
            >
              {/* Page image */}
              <img
                src={img}
                alt={`Page ${pageNum}`}
                className="w-full h-full object-cover block"
                style={{
                  opacity: isSelected ? 1 : 0.85,
                  transition: "opacity 0.2s ease",
                }}
              />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-200"
                style={{
                  background: isSelected
                    ? "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, transparent 60%)"
                    : "rgba(0,0,0,0)",
                  opacity: 1,
                }}
              />

              {/* Hover hint (unselected only) */}
              {!isSelected && (
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ background: "rgba(0,0,0,0.35)" }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(99,102,241,0.85)",
                      boxShadow: "0 4px 14px rgba(99,102,241,0.5)",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Page number badge */}
              <div
                className="absolute bottom-2 left-2"
              >
                <span
                  className="px-1.5 py-0.5 rounded text-white"
                  style={{
                    fontSize: "9px",
                    fontFamily: "'SF Mono', monospace",
                    letterSpacing: "0.05em",
                    background: "rgba(0,0,0,0.65)",
                    backdropFilter: "blur(4px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {pageNum}
                </span>
              </div>

              {/* Selection order badge */}
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <span
                    className="flex items-center justify-center w-5 h-5 rounded-full text-white font-bold"
                    style={{
                      fontSize: "9px",
                      fontFamily: "'SF Mono', monospace",
                      background:
                        "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                      boxShadow:
                        "0 2px 8px rgba(99,102,241,0.5), 0 0 0 1.5px rgba(165,180,252,0.3)",
                    }}
                  >
                    {order}
                  </span>
                </div>
              )}

              {/* Selected checkmark overlay (top-left) */}
              {isSelected && (
                <div className="absolute top-2 left-2">
                  <div
                    className="w-4 h-4 rounded flex items-center justify-center"
                    style={{
                      background: "rgba(99,102,241,0.9)",
                      border: "1px solid rgba(165,180,252,0.4)",
                    }}
                  >
                    <svg
                      width="8"
                      height="8"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}