import { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import "./PDFToImages.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

function PDFToImages() {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    setFile(selectedFile);
    setPages([]);
  };

  const convertPDF = async () => {
    if (!file) {
      alert("Please upload a PDF first.");
      return;
    }

    setLoading(true);

    try {
      const arrayBuffer = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: arrayBuffer,
      }).promise;

      const convertedPages = [];

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);

        const viewport = page.getViewport({
          scale: 1.5,
        });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvasContext: context,
          viewport,
        }).promise;

        const imageUrl = canvas.toDataURL("image/jpeg", 0.92);

        convertedPages.push({
          pageNumber,
          imageUrl,
        });
      }

      setPages(convertedPages);
    } catch (error) {
      console.error(error);
      alert("Failed to convert PDF.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = (imageUrl, pageNumber) => {
    const link = document.createElement("a");

    link.href = imageUrl;
    link.download = `pixora-page-${pageNumber}.jpg`;

    link.click();
  };

  const downloadAll = () => {
    pages.forEach((page) => {
      downloadImage(page.imageUrl, page.pageNumber);
    });
  };

  const reset = () => {
    setFile(null);
    setPages([]);
  };

  return (
    <div className="pdf-images-tool">

      <div className="pdf-images-header">
        <div className="pdf-images-icon">🖼️</div>

        <div>
          <h1>PDF to Images</h1>

          <p>
            Convert PDF pages into high-quality JPG images.
          </p>
        </div>
      </div>

      {!file && (
        <label className="pdf-images-upload">
          <div className="pdf-upload-icon">📄</div>

          <h3>Upload your PDF</h3>

          <p>
            Click to choose a PDF from your device
          </p>

          <span className="pdf-upload-button">
            Choose PDF
          </span>

          <small>
            PDF files only
          </small>

          <input
            type="file"
            accept="application/pdf"
            onChange={handleFile}
            hidden
          />
        </label>
      )}

      {file && pages.length === 0 && (
        <div className="pdf-images-workspace">

          <div className="pdf-selected-file">
            <div className="pdf-selected-icon">
              📄
            </div>

            <div className="pdf-selected-info">
              <strong>{file.name}</strong>
              <span>Ready to convert</span>
            </div>

            <button
              className="pdf-change-button"
              onClick={reset}
            >
              Change
            </button>
          </div>

          <button
            className="pdf-convert-button"
            onClick={convertPDF}
            disabled={loading}
          >
            {loading ? "Converting..." : "🖼️ Convert to Images"}
          </button>
        </div>
      )}

      {pages.length > 0 && (
        <div className="pdf-result">

          <div className="pdf-result-header">
            <div>
              <span className="pdf-success">
                ✓ Complete
              </span>

              <h2>
                {pages.length} Images Created
              </h2>

              <p>
                Each PDF page has been converted into a JPG image.
              </p>
            </div>
          </div>

          <div className="pdf-images-grid">
            {pages.map((page) => (
              <div
                className="pdf-image-card"
                key={page.pageNumber}
              >
                <div className="pdf-image-preview">
                  <img
                    src={page.imageUrl}
                    alt={`Page ${page.pageNumber}`}
                  />
                </div>

                <div className="pdf-image-footer">
                  <strong>
                    Page {page.pageNumber}
                  </strong>

                  <button
                    onClick={() =>
                      downloadImage(
                        page.imageUrl,
                        page.pageNumber
                      )
                    }
                  >
                    ↓ Download
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pdf-result-actions">
            <button
              className="download-all-button"
              onClick={downloadAll}
            >
              ↓ Download All Images
            </button>

            <button
              className="pdf-reset-button"
              onClick={reset}
            >
              Start Again
            </button>
          </div>
        </div>
      )}

      <div className="pdf-images-note">
        🔒 Your PDF is processed directly in your browser.
      </div>

    </div>
  );
}

export default PDFToImages;