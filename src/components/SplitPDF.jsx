import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import "./SplitPDF.css";

function SplitPDF() {
  const [file, setFile] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [pages, setPages] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [resultSize, setResultSize] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = async (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      setFile(selectedFile);
      setPageCount(pdf.getPageCount());
      setPages("");
      setResultUrl("");
      setResultSize(null);
      setError("");
    } catch {
      setError("Unable to read this PDF file.");
    }
  };

  const parsePages = (input, totalPages) => {
    const selected = new Set();

    const parts = input
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);

    for (const part of parts) {
      if (part.includes("-")) {
        const [startText, endText] = part.split("-");

        const start = Number(startText);
        const end = Number(endText);

        if (
          !Number.isInteger(start) ||
          !Number.isInteger(end) ||
          start < 1 ||
          end > totalPages ||
          start > end
        ) {
          return null;
        }

        for (let i = start; i <= end; i++) {
          selected.add(i);
        }
      } else {
        const page = Number(part);

        if (
          !Number.isInteger(page) ||
          page < 1 ||
          page > totalPages
        ) {
          return null;
        }

        selected.add(page);
      }
    }

    return [...selected].sort((a, b) => a - b);
  };

  const splitPDF = async () => {
    if (!file) {
      setError("Please upload a PDF first.");
      return;
    }

    if (!pages.trim()) {
      setError("Please enter the pages you want to extract.");
      return;
    }

    const selectedPages = parsePages(pages, pageCount);

    if (!selectedPages || selectedPages.length === 0) {
      setError("Please enter valid page numbers or ranges.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const bytes = await file.arrayBuffer();

      const sourcePdf = await PDFDocument.load(bytes);
      const newPdf = await PDFDocument.create();

      const pageIndexes = selectedPages.map((page) => page - 1);

      const copiedPages = await newPdf.copyPages(
        sourcePdf,
        pageIndexes
      );

      copiedPages.forEach((page) => {
        newPdf.addPage(page);
      });

      const pdfBytes = await newPdf.save();

      const blob = new Blob([pdfBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      setResultUrl(url);
      setResultSize(blob.size);
    } catch {
      setError("Something went wrong while splitting the PDF.");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!resultUrl) return;

    const link = document.createElement("a");

    link.href = resultUrl;
    link.download = `pixora-split-${file.name}`;

    link.click();
  };

  const reset = () => {
    setFile(null);
    setPageCount(0);
    setPages("");
    setResultUrl("");
    setResultSize(null);
    setError("");
    setLoading(false);
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="split-pdf-tool">
      <div className="split-header">
        <div className="split-icon">✂️</div>

        <div>
          <h1>Split PDF</h1>

          <p>
            Extract selected pages from a PDF and create a new
            document.
          </p>
        </div>
      </div>

      {!file && (
        <label className="split-upload">
          <div className="upload-icon">📄</div>

          <h3>Choose a PDF file</h3>

          <p>
            Click here to select a PDF from your device
          </p>

          <span className="upload-button">
            Choose PDF
          </span>

          <small>
            PDF files only
          </small>

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => handleFile(e.target.files[0])}
            hidden
          />
        </label>
      )}

      {file && (
        <div className="split-workspace">
          <div className="pdf-file-card">
            <div className="pdf-file-icon">
              📄
            </div>

            <div className="pdf-file-info">
              <strong>{file.name}</strong>

              <span>
                {pageCount} pages • {formatSize(file.size)}
              </span>
            </div>

            <button
              className="change-button"
              onClick={reset}
            >
              Change
            </button>
          </div>

          <div className="page-selection">
            <h3>Select Pages</h3>

            <p>
              Enter page numbers or ranges.
            </p>

            <input
              type="text"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Example: 1,3,5 or 2-4"
            />

            <small>
              This PDF contains {pageCount} pages.
            </small>
          </div>

          {error && (
            <div className="split-error">
              {error}
            </div>
          )}

          <div className="split-actions">
            <button
              className="split-button"
              onClick={splitPDF}
              disabled={loading}
            >
              {loading ? "Splitting..." : "✂️ Split PDF"}
            </button>

            <button
              className="reset-button"
              onClick={reset}
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {resultUrl && (
        <div className="split-result">
          <span className="success-badge">
            ✓ Complete
          </span>

          <h2>PDF Split Successfully</h2>

          <p>
            Your selected pages have been extracted into a new
            PDF.
          </p>

          <div className="result-size">
            <span>New PDF size</span>
            <strong>{formatSize(resultSize)}</strong>
          </div>

          <button
            className="download-button"
            onClick={downloadPDF}
          >
            ↓ Download Split PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default SplitPDF;