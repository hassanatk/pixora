import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import "./MergePDF.css";

function MergePDF() {
  const [files, setFiles] = useState([]);
  const [merging, setMerging] = useState(false);

  const handleFiles = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const pdfFiles = selectedFiles.filter(
      (file) => file.type === "application/pdf"
    );

    if (pdfFiles.length === 0) {
      alert("Please select PDF files.");
      return;
    }

    setFiles((prev) => [...prev, ...pdfFiles]);
    e.target.value = "";
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const moveUp = (index) => {
    if (index === 0) return;

    setFiles((prev) => {
      const updated = [...prev];

      [updated[index - 1], updated[index]] = [
        updated[index],
        updated[index - 1],
      ];

      return updated;
    });
  };

  const moveDown = (index) => {
    if (index === files.length - 1) return;

    setFiles((prev) => {
      const updated = [...prev];

      [updated[index], updated[index + 1]] = [
        updated[index + 1],
        updated[index],
      ];

      return updated;
    });
  };

  const formatSize = (bytes) => {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const mergePDFs = async () => {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files.");
      return;
    }

    setMerging(true);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();

        const pdf = await PDFDocument.load(arrayBuffer);

        const pages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        pages.forEach((page) => {
          mergedPdf.addPage(page);
        });
      }

      const mergedBytes = await mergedPdf.save();

      const blob = new Blob([mergedBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "pixora-merged.pdf";
      link.click();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert(
        "Could not merge the PDFs. Please make sure the files are valid PDF documents."
      );
    } finally {
      setMerging(false);
    }
  };

  const reset = () => {
    setFiles([]);
  };

  return (
    <div className="merge-pdf-tool">

      <div className="merge-pdf-header">
        <div className="merge-pdf-icon">📑</div>

        <div>
          <h1>Merge PDF</h1>

          <p>
            Combine multiple PDF files into one document.
            Everything is processed directly in your browser.
          </p>
        </div>
      </div>

      {files.length === 0 && (
        <label className="merge-upload">

          <div className="merge-upload-icon">☁️</div>

          <h3>Upload your PDF files</h3>

          <p>
            Select two or more PDF files to combine them.
          </p>

          <span className="merge-upload-button">
            Choose PDF Files
          </span>

          <small>
            PDF files only
          </small>

          <input
            type="file"
            accept="application/pdf"
            multiple
            onChange={handleFiles}
            hidden
          />

        </label>
      )}

      {files.length > 0 && (
        <div className="merge-workspace">

          <div className="merge-workspace-top">
            <div>
              <h2>PDF Files</h2>

              <p>
                {files.length}{" "}
                {files.length === 1 ? "file" : "files"} selected
              </p>
            </div>

            <label className="add-pdf-button">
              + Add PDFs

              <input
                type="file"
                accept="application/pdf"
                multiple
                onChange={handleFiles}
                hidden
              />
            </label>
          </div>

          <div className="pdf-file-list">

            {files.map((file, index) => (
              <div
                className="pdf-file-item"
                key={`${file.name}-${file.lastModified}-${index}`}
              >

                <div className="pdf-number">
                  {index + 1}
                </div>

                <div className="pdf-file-icon">
                  PDF
                </div>

                <div className="pdf-file-info">
                  <strong>{file.name}</strong>

                  <span>
                    {formatSize(file.size)}
                  </span>
                </div>

                <div className="pdf-controls">

                  <button
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    title="Move up"
                  >
                    ↑
                  </button>

                  <button
                    onClick={() => moveDown(index)}
                    disabled={index === files.length - 1}
                    title="Move down"
                  >
                    ↓
                  </button>

                  <button
                    className="remove-pdf"
                    onClick={() => removeFile(index)}
                    title="Remove"
                  >
                    ×
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="merge-actions">

            <button
              className="merge-button"
              onClick={mergePDFs}
              disabled={merging || files.length < 2}
            >
              {merging ? "Merging PDFs..." : "📑 Merge PDFs"}
            </button>

            <button
              className="merge-reset-button"
              onClick={reset}
              disabled={merging}
            >
              Reset
            </button>

          </div>

          {files.length < 2 && (
            <p className="merge-note">
              Add at least 2 PDF files to merge them.
            </p>
          )}

        </div>
      )}

    </div>
  );
}

export default MergePDF;