import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import "./CompressPDF.css";

function CompressPDF() {
  const [file, setFile] = useState(null);
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedSize, setCompressedSize] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    setFile(selectedFile);
    setCompressedUrl("");
    setCompressedSize(null);
    setError("");
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const compressPDF = async () => {
    if (!file) {
      setError("Please upload a PDF first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const bytes = await file.arrayBuffer();

      const pdf = await PDFDocument.load(bytes);

      const compressedBytes = await pdf.save({
        useObjectStreams: true,
      });

      const blob = new Blob([compressedBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      setCompressedUrl(url);
      setCompressedSize(blob.size);
    } catch (err) {
      console.error(err);
      setError("Compression failed. Please try another PDF.");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!compressedUrl || !file) return;

    const link = document.createElement("a");

    link.href = compressedUrl;
    link.download = `pixora-compressed-${file.name}`;

    link.click();
  };

  const reset = () => {
    if (compressedUrl) {
      URL.revokeObjectURL(compressedUrl);
    }

    setFile(null);
    setCompressedUrl("");
    setCompressedSize(null);
    setError("");
    setLoading(false);
  };

  return (
    <div className="compress-pdf-tool">

      <div className="compress-pdf-header">
        <div className="compress-pdf-icon">🗜️</div>

        <div>
          <h1>Compress PDF</h1>

          <p>
            Reduce your PDF file size while keeping the document usable.
          </p>
        </div>
      </div>

      {!file && (
        <label className="compress-pdf-upload">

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
        <div className="compress-pdf-workspace">

          <div className="pdf-file-card">

            <div className="pdf-file-icon">
              📄
            </div>

            <div className="pdf-file-info">
              <strong>{file.name}</strong>

              <span>
                Original size: {formatSize(file.size)}
              </span>
            </div>

            <button
              className="change-button"
              onClick={reset}
            >
              Change
            </button>

          </div>

          <div className="compression-info">

            <div className="info-icon">
              ℹ️
            </div>

            <div>
              <h3>PDF Compression</h3>

              <p>
                Pixora will optimize the PDF structure and remove
                unnecessary overhead where possible.
              </p>
            </div>

          </div>

          {error && (
            <div className="compress-pdf-error">
              {error}
            </div>
          )}

          <div className="compress-pdf-actions">

            <button
              className="compress-pdf-button"
              onClick={compressPDF}
              disabled={loading}
            >
              {loading ? "Compressing..." : "🗜️ Compress PDF"}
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

      {compressedUrl && (
        <div className="compress-pdf-result">

          <span className="success-badge">
            ✓ Complete
          </span>

          <h2>Compression Complete</h2>

          <p>
            Your PDF has been processed successfully.
          </p>

          <div className="size-comparison">

            <div className="size-box">
              <span>Original</span>
              <strong>{formatSize(file.size)}</strong>
            </div>

            <div className="size-arrow">
              →
            </div>

            <div className="size-box">
              <span>Processed</span>
              <strong>{formatSize(compressedSize)}</strong>
            </div>

          </div>

          <button
            className="download-button"
            onClick={downloadPDF}
          >
            ↓ Download Compressed PDF
          </button>

        </div>
      )}

    </div>
  );
}

export default CompressPDF;