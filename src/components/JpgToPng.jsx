import { useState } from "react";
import "./JpgToPng.css";

function JpgToPng() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [convertedUrl, setConvertedUrl] = useState("");

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!["image/jpeg", "image/jpg"].includes(selectedFile.type)) {
      alert("Please select a JPG or JPEG image.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setConvertedUrl("");
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const convertToPng = () => {
    if (!file) {
      alert("Please upload a JPG image first.");
      return;
    }

    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");

      canvas.width = image.width;
      canvas.height = image.height;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(image, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Conversion failed.");
            return;
          }

          const url = URL.createObjectURL(blob);
          setConvertedUrl(url);
        },
        "image/png"
      );
    };

    image.src = preview;
  };

  const downloadPng = () => {
    if (!convertedUrl || !file) return;

    const originalName = file.name.replace(/\.[^/.]+$/, "");

    const link = document.createElement("a");
    link.href = convertedUrl;
    link.download = `${originalName}.png`;
    link.click();
  };

  const reset = () => {
    setFile(null);
    setPreview("");
    setConvertedUrl("");
  };

  return (
    <div className="jpg-png-tool">

      <div className="converter-header">
        <div className="converter-icon">🖼️</div>

        <div>
          <h1>JPG to PNG</h1>

          <p>
            Convert JPG images to PNG format quickly and easily.
            Your image is processed directly in your browser.
          </p>
        </div>
      </div>

      {!file && (
        <label className="converter-upload">

          <div className="upload-icon">☁️</div>

          <h3>Drop your JPG image here</h3>

          <p>or click to browse from your device</p>

          <span className="upload-button">
            Choose JPG Image
          </span>

          <small>
            JPG or JPEG • Processed locally in your browser
          </small>

          <input
            type="file"
            accept="image/jpeg,image/jpg"
            onChange={handleInputChange}
            hidden
          />

        </label>
      )}

      {file && (
        <div className="converter-workspace">

          <div className="image-preview-card">

            <div className="preview-label">
              <span>Original JPG</span>
              <strong>{file.name}</strong>
            </div>

            <div className="image-preview">
              <img src={preview} alt="Original JPG" />
            </div>

          </div>

          <div className="converter-actions">

            {!convertedUrl && (
              <button
                className="convert-button"
                onClick={convertToPng}
              >
                🔄 Convert to PNG
              </button>
            )}

            {convertedUrl && (
              <button
                className="download-button"
                onClick={downloadPng}
              >
                ↓ Download PNG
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

              <h2>Your PNG is ready</h2>

              <p>
                The JPG image has been successfully converted to PNG.
              </p>

              <div className="result-preview">
                <img
                  src={convertedUrl}
                  alt="Converted PNG"
                />
              </div>

              <button
                className="download-button"
                onClick={downloadPng}
              >
                ↓ Download PNG
              </button>

            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default JpgToPng;