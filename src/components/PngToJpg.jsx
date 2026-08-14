import { useState } from "react";
import "./PngToJpg.css";

function PngToJpg() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [convertedUrl, setConvertedUrl] = useState("");
  const [quality, setQuality] = useState(90);
  const [convertedSize, setConvertedSize] = useState(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "image/png") {
      alert("Please select a PNG image.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setConvertedUrl("");
    setConvertedSize(null);
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const convertToJpg = () => {
    if (!file) {
      alert("Please upload a PNG image first.");
      return;
    }

    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");

      canvas.width = image.width;
      canvas.height = image.height;

      const ctx = canvas.getContext("2d");

      // JPG doesn't support transparency.
      // Use white background for transparent PNG areas.
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(image, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Conversion failed.");
            return;
          }

          const url = URL.createObjectURL(blob);

          setConvertedUrl(url);
          setConvertedSize(blob.size);
        },
        "image/jpeg",
        quality / 100
      );
    };

    image.src = preview;
  };

  const downloadJpg = () => {
    if (!convertedUrl || !file) return;

    const originalName = file.name.replace(/\.[^/.]+$/, "");

    const link = document.createElement("a");

    link.href = convertedUrl;
    link.download = `${originalName}.jpg`;

    link.click();
  };

  const reset = () => {
    setFile(null);
    setPreview("");
    setConvertedUrl("");
    setConvertedSize(null);
    setQuality(90);
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="png-jpg-tool">

      <div className="converter-header">
        <div className="converter-icon">🖼️</div>

        <div>
          <h1>PNG to JPG</h1>

          <p>
            Convert PNG images to JPG format with adjustable
            image quality.
          </p>
        </div>
      </div>

      {!file && (
        <label className="converter-upload">

          <div className="upload-icon">☁️</div>

          <h3>Drop your PNG image here</h3>

          <p>or click to browse from your device</p>

          <span className="upload-button">
            Choose PNG Image
          </span>

          <small>
            PNG • Processed locally in your browser
          </small>

          <input
            type="file"
            accept="image/png"
            onChange={handleInputChange}
            hidden
          />

        </label>
      )}

      {file && (
        <div className="converter-workspace">

          <div className="image-preview-card">

            <div className="preview-label">
              <span>Original PNG</span>

              <strong>
                {file.name}
              </strong>
            </div>

            <div className="image-preview">
              <img
                src={preview}
                alt="Original PNG"
              />
            </div>

            <div className="file-size">
              Original size: <strong>{formatSize(file.size)}</strong>
            </div>

          </div>

          <div className="quality-card">

            <div className="quality-top">

              <div>
                <h3>JPG Quality</h3>

                <p>
                  Higher quality creates a larger JPG file.
                </p>
              </div>

              <div className="quality-value">
                {quality}%
              </div>

            </div>

            <input
              className="quality-slider"
              type="range"
              min="10"
              max="100"
              value={quality}
              onChange={(e) => {
                setQuality(Number(e.target.value));
                setConvertedUrl("");
                setConvertedSize(null);
              }}
            />

            <div className="slider-labels">
              <span>Smaller file</span>
              <span>Better quality</span>
            </div>

          </div>

          <div className="converter-actions">

            <button
              className="convert-button"
              onClick={convertToJpg}
            >
              🔄 Convert to JPG
            </button>

            {convertedUrl && (
              <button
                className="download-button"
                onClick={downloadJpg}
              >
                ↓ Download JPG
              </button>
            )}

            <button
              className="reset-button"
              onClick={reset}
            >
              Reset
            </button>

          </div>

          {convertedUrl && (
            <div className="conversion-result">

              <div className="success-badge">
                ✓ Conversion Complete
              </div>

              <h2>Your JPG is ready</h2>

              <p>
                Your PNG image has been converted successfully.
              </p>

              <div className="size-comparison">

                <div className="size-box">
                  <span>Original PNG</span>
                  <strong>{formatSize(file.size)}</strong>
                </div>

                <div className="size-arrow">
                  →
                </div>

                <div className="size-box">
                  <span>Converted JPG</span>
                  <strong>{formatSize(convertedSize)}</strong>
                </div>

              </div>

              <div className="result-preview">
                <img
                  src={convertedUrl}
                  alt="Converted JPG"
                />
              </div>

              <button
                className="download-button"
                onClick={downloadJpg}
              >
                ↓ Download JPG
              </button>

            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default PngToJpg;