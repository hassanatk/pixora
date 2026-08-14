import { useState } from "react";
import "./A4Preparation.css";

function A4Preparation() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [orientation, setOrientation] = useState("portrait");
  const [resultUrl, setResultUrl] = useState("");

  const handleUpload = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    const url = URL.createObjectURL(selectedFile);

    setFile(selectedFile);
    setPreview(url);
    setResultUrl("");
  };

  const prepareA4 = () => {
    if (!file) {
      alert("Please upload an image first.");
      return;
    }

    const img = new Image();

    img.onload = () => {
      // A4 at 300 DPI
      let canvasWidth = 2480;
      let canvasHeight = 3508;

      if (orientation === "landscape") {
        [canvasWidth, canvasHeight] = [canvasHeight, canvasWidth];
      }

      const canvas = document.createElement("canvas");

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      const ctx = canvas.getContext("2d");

      // White A4 background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Fit image inside A4 while keeping aspect ratio
      const scale = Math.min(
        canvasWidth / img.width,
        canvasHeight / img.height
      );

      const newWidth = img.width * scale;
      const newHeight = img.height * scale;

      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;

      ctx.drawImage(
        img,
        x,
        y,
        newWidth,
        newHeight
      );

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Could not prepare the image.");
            return;
          }

          const url = URL.createObjectURL(blob);
          setResultUrl(url);
        },
        "image/jpeg",
        0.95
      );
    };

    img.src = preview;
  };

  const downloadImage = () => {
    if (!resultUrl) return;

    const link = document.createElement("a");

    link.href = resultUrl;
    link.download = `pixora-a4-${orientation}.jpg`;

    link.click();
  };

  const reset = () => {
    setFile(null);
    setPreview("");
    setResultUrl("");
    setOrientation("portrait");
  };

  return (
    <div className="a4-tool">

      <div className="a4-header">
        <div className="a4-icon">🖨️</div>

        <div>
          <h1>A4 Preparation</h1>

          <p>
            Prepare your image for clean A4 printing.
            Choose the orientation and download a print-ready image.
          </p>
        </div>
      </div>

      {!file && (
        <label className="a4-upload">

          <div className="a4-upload-icon">☁️</div>

          <h3>Upload your image</h3>

          <p>
            Click to choose an image from your device
          </p>

          <span className="a4-upload-button">
            Choose Image
          </span>

          <small>
            JPG, JPEG, PNG or WebP
          </small>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            hidden
          />

        </label>
      )}

      {file && (
        <div className="a4-workspace">

          <div className="a4-file">

            <div className="a4-file-preview">
              <img src={preview} alt="Original" />
            </div>

            <div className="a4-file-info">
              <strong>{file.name}</strong>

              <span>
                Original image
              </span>
            </div>

            <button
              className="a4-change"
              onClick={reset}
            >
              Change
            </button>

          </div>

          <div className="a4-settings">

            <h3>Print Settings</h3>

            <p>
              Select the A4 page orientation.
            </p>

            <div className="orientation-buttons">

              <button
                className={
                  orientation === "portrait"
                    ? "orientation active"
                    : "orientation"
                }
                onClick={() => {
                  setOrientation("portrait");
                  setResultUrl("");
                }}
              >
                <span>▯</span>
                <strong>Portrait</strong>
                <small>2480 × 3508 px</small>
              </button>

              <button
                className={
                  orientation === "landscape"
                    ? "orientation active"
                    : "orientation"
                }
                onClick={() => {
                  setOrientation("landscape");
                  setResultUrl("");
                }}
              >
                <span>▭</span>
                <strong>Landscape</strong>
                <small>3508 × 2480 px</small>
              </button>

            </div>

          </div>

          <div className="a4-actions">

            <button
              className="a4-primary"
              onClick={prepareA4}
            >
              🖨️ Prepare A4 Image
            </button>

            <button
              className="a4-reset"
              onClick={reset}
            >
              Reset
            </button>

          </div>

        </div>
      )}

      {resultUrl && (
        <div className="a4-result">

          <div className="a4-success">
            ✓ A4 Ready
          </div>

          <h2>Your image is ready for A4 printing</h2>

          <p>
            The image has been placed on an A4 canvas in{" "}
            <strong>{orientation}</strong> orientation.
          </p>

          <div className="a4-result-preview">
            <img
              src={resultUrl}
              alt="A4 prepared preview"
            />
          </div>

          <button
            className="a4-download"
            onClick={downloadImage}
          >
            ↓ Download A4 Image
          </button>

        </div>
      )}

    </div>
  );
}

export default A4Preparation;