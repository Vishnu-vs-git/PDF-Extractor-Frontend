import { useState } from "react";
import { pdfService } from "../services/pdfService";
import PdfPreview from "../components/PdfPreview";
import Swal from "sweetalert2";

export interface IExportPdfInput {
  pdfUrl: string;
  pages: number[];
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");
  const [selectedPages, setSelectedPages] = useState<number[]>([]);

  const handleUpload = async () => {
    if (!file) {
      Swal.fire({
        icon:"warning",
        title: "Warning",
        text:"No pdf selected"
      })
      return
    };
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    try {
      const res = await pdfService.uploadPdf(formData);
      console.log("clodu", res);
      Swal.fire({
        icon:"success",
        iconColor:"green",
        title:"Success",
        text:"Pdf uploaded successfully"
      })
      setUrl(res.data.data.url);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemovePdf = () => {
    setUrl("");
    setSelectedPages([]);
    setFile(null);
  };

  return (
    <div
      className="w-full text-white"
      style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}
    >
      {/* ── Upload card ── */}
      <div
        className="rounded-2xl p-6"
        style={{
          background: "rgba(10,10,28,0.7)",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow:
            "0 0 0 1px rgba(99,102,241,0.06), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.15) 100%)",
              border: "1px solid rgba(99,102,241,0.25)",
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(165,180,252,0.9)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div>
            <h2
              className="font-semibold"
              style={{
                fontSize: "15px",
                letterSpacing: "-0.02em",
                color: "rgba(226,232,240,0.95)",
              }}
            >
              PDF Extractor
            </h2>
            <p
              style={{
                fontSize: "11px",
                color: "rgba(148,163,184,0.5)",
                letterSpacing: "0.01em",
              }}
            >
              Upload · Select pages · Export
            </p>
          </div>
        </div>

        {/* File drop zone */}
        <label
          htmlFor="pdf-upload"
          className="flex flex-col items-center justify-center gap-3 w-full rounded-xl cursor-pointer mb-4"
          style={{
            padding: "28px 20px",
            border: file
              ? "1px solid rgba(99,102,241,0.4)"
              : "1px dashed rgba(255,255,255,0.1)",
            background: file
              ? "rgba(99,102,241,0.06)"
              : "rgba(255,255,255,0.02)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            if (!file) {
              e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)";
              e.currentTarget.style.background = "rgba(99,102,241,0.04)";
            }
          }}
          onMouseLeave={(e) => {
            if (!file) {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              e.currentTarget.style.background = "rgba(255,255,255,0.02)";
            }
          }}
        >
          {file ? (
            <>
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: "rgba(99,102,241,0.15)",
                  border: "1px solid rgba(99,102,241,0.3)",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(165,180,252,1)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="text-center">
                <p
                  style={{
                    fontSize: "13px",
                    color: "rgba(165,180,252,0.9)",
                    fontWeight: 500,
                  }}
                >
                  {file.name}
                </p>
                <p
                  style={{ fontSize: "11px", color: "rgba(148,163,184,0.45)" }}
                >
                  {(file.size / 1024 / 1024).toFixed(2)} MB · Click to change
                </p>
              </div>
            </>
          ) : (
            <>
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(148,163,184,0.6)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 16 12 12 8 16" />
                  <line x1="12" y1="12" x2="12" y2="21" />
                  <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                </svg>
              </div>
              <div className="text-center">
                <p
                  style={{ fontSize: "13px", color: "rgba(148,163,184,0.7)" }}
                >
                  Drop a PDF or{" "}
                  <span style={{ color: "rgba(165,180,252,0.85)" }}>
                    browse
                  </span>
                </p>
                <p
                  style={{ fontSize: "11px", color: "rgba(100,116,139,0.6)" }}
                >
                  application/pdf only
                </p>
              </div>
            </>
          )}
          <input
            id="pdf-upload"
            type="file"
            accept="application/pdf"
           onChange={(e) => {
  const selectedFile = e.target.files?.[0];

  if (!selectedFile) return;

  // 🔥 TYPE VALIDATION
  if (selectedFile.type !== "application/pdf") {
    Swal.fire({
      icon: "error",
      title: "Invalid File",
      text: "Only PDF files are allowed",
    });

    e.target.value = ""; // reset input
    return;
  }

  // 🔥 OPTIONAL: SIZE VALIDATION (5MB example)
  if (selectedFile.size > 50 * 1024 * 1024) {
    Swal.fire({
      icon: "error",
      title: "File too large",
      text: "Max file size is 50MB",
    });

    e.target.value = "";
    return;
  }

  setFile(selectedFile);
}}
            className="hidden"
          />
        </label>

        {/* Upload button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          style={{
            background: loading
              ? "rgba(99,102,241,0.3)"
              : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
            color: loading ? "rgba(165,180,252,0.6)" : "white",
            border: "1px solid rgba(99,102,241,0.35)",
            boxShadow: loading
              ? "none"
              : "0 4px 16px rgba(99,102,241,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s ease",
            letterSpacing: "0.01em",
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.boxShadow =
                "0 6px 24px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.14)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.currentTarget.style.boxShadow =
                "0 4px 16px rgba(99,102,241,0.25), inset 0 1px 0 rgba(255,255,255,0.1)";
              e.currentTarget.style.transform = "translateY(0)";
            }
          }}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Uploading…
            </>
          ) : (
            <>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 16 12 12 8 16" />
                <line x1="12" y1="12" x2="12" y2="21" />
                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
              </svg>
              Upload PDF
            </>
          )}
        </button>
      </div>

      {/* ── Post-upload section ── */}
      {url && (
        <div className="mt-4">
          {/* Top bar */}
          <div
            className="flex justify-between items-center px-4 py-3 rounded-xl mb-3"
            style={{
              background: "rgba(10,10,28,0.6)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full"
                style={{
                  background: "#34d399",
                  boxShadow: "0 0 6px rgba(52,211,153,0.8)",
                }}
              />
              <span
                style={{ fontSize: "12px", color: "rgba(148,163,184,0.65)" }}
              >
                {selectedPages.length === 0
                  ? "No pages selected"
                  : `${selectedPages.length} page${selectedPages.length > 1 ? "s" : ""} selected`}
              </span>
            </div>

            <div className="flex gap-2">
              {selectedPages.length > 0 && (
                <button
                  onClick={() => setSelectedPages([])}
                  className="px-3 py-1 rounded-lg text-xs font-medium"
                  style={{
                    color: "rgba(252,165,165,0.8)",
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.15)",
                    cursor: "pointer",
                    transition: "all 0.18s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(239,68,68,0.15)";
                    e.currentTarget.style.borderColor = "rgba(239,68,68,0.28)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(239,68,68,0.08)";
                    e.currentTarget.style.borderColor = "rgba(239,68,68,0.15)";
                  }}
                >
                  Reset Selection
                </button>
              )}
              <button
                onClick={handleRemovePdf}
                className="px-3 py-1 rounded-lg text-xs font-medium"
                style={{
                  color: "rgba(148,163,184,0.7)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  cursor: "pointer",
                  transition: "all 0.18s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(226,232,240,0.9)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.color = "rgba(148,163,184,0.7)";
                }}
              >
                Remove PDF
              </button>
            </div>
          </div>

          {/* PDF Preview */}
          <div
            className="rounded-xl overflow-hidden"
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(5,5,18,0.5)",
            }}
          >
            <PdfPreview
              url={url}
              selectedPages={selectedPages}
              onSelectPages={setSelectedPages}
            />
          </div>
        </div>
      )}

      {/* ── Extract CTA ── */}
      {selectedPages.length > 0 && (
        <button
          onClick={async () => {
            try {
              const res = await pdfService.extractPdf({
                pdfUrl: url,
                pages: [...selectedPages].sort((a, b) => a - b),
              });
              const newUrl = res.data.data.url;
              const downloadUrl = newUrl.replace(
                "/upload/",
                "/upload/fl_attachment/"
              );
              const link = document.createElement("a");
              link.href = downloadUrl;
              link.download = "extracted.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            } catch (err) {
              console.log(err);
            }
          }}
          className="mt-4 w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          style={{
            background:
              "linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(5,150,105,0.12) 100%)",
            color: "rgba(52,211,153,0.95)",
            border: "1px solid rgba(16,185,129,0.25)",
            boxShadow: "0 4px 16px rgba(16,185,129,0.1)",
            cursor: "pointer",
            letterSpacing: "0.01em",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(16,185,129,0.22) 0%, rgba(5,150,105,0.18) 100%)";
            e.currentTarget.style.borderColor = "rgba(16,185,129,0.4)";
            e.currentTarget.style.boxShadow =
              "0 6px 24px rgba(16,185,129,0.18)";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(5,150,105,0.12) 100%)";
            e.currentTarget.style.borderColor = "rgba(16,185,129,0.25)";
            e.currentTarget.style.boxShadow = "0 4px 16px rgba(16,185,129,0.1)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Extract {selectedPages.length} Page
          {selectedPages.length > 1 ? "s" : ""} as PDF
        </button>
      )}
    </div>
  );
}