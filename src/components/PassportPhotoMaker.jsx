import { useState } from "react";
import "./PassportPhotoMaker.css";

function PassportPhotoMaker() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [size, setSize] = useState("35x45");
  const [copies, setCopies] = useState(8);

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const reset = () => {
    setImage(null);
    setPreview("");
    setSize("35x45");
    setCopies(8);
  };

  const downloadPhoto = () => {
    if (!preview) {
      alert("Please upload a photo first.");
      return;
    }

    const img = new Image();

    img.onload = () => {
      let width;
      let height;

      if (size === "35x45") {
        width = 413;
        height = 531;
      } else if (size === "2x2") {
        width = 600;
        height = 600;
      } else {
        width = 354;
        height = 472;
      }

      const canvas = document.createElement("canvas");

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);

      const imageRatio = img.width / img.height;
      const targetRatio = width / height;

      let drawWidth;
      let drawHeight;
      let offsetX;
      let offsetY;

      if (imageRatio > targetRatio) {
        drawHeight = height;
        drawWidth = height * imageRatio;
        offsetX = (width - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = width;
        drawHeight = width / imageRatio;
        offsetX = 0;
        offsetY = (height - drawHeight) / 2;
      }

      ctx.drawImage(
        img,
        offsetX,
        offsetY,
        drawWidth,
        drawHeight
      );

      const link = document.createElement("a");

      link.download = "pixora-passport-photo.jpg";
      link.href = canvas.toDataURL("image/jpeg", 0.95);

      link.click();
    };

    img.src = preview;
  };

  return (
    <div className="passport-tool">

      <div className="passport-header">
        <div className="passport-icon">🪪</div>

        <div>
          <h1>Passport Photo Maker</h1>

          <p>
            Prepare your photo for passport, ID and official
            document printing.
          </p>
        </div>
      </div>

      {!image && (
        <label className="passport-upload">

          <div className="passport-upload-icon">
            📷
          </div>

          <h3>Upload your photo</h3>

          <p>
            Choose a clear photo from your device
          </p>

          <span className="passport-upload-button">
            Choose Image
          </span>

          <small>
            JPG, PNG or WebP
          </small>

          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            hidden
          />

        </label>
      )}

      {image && (
        <div className="passport-workspace">

          <div className="passport-preview-card">

            <div className="passport-preview">
              <img
                src={preview}
                alt="Passport preview"
              />
            </div>

            <div className="passport-file-info">
              <strong>{image.name}</strong>

              <span>
                Your uploaded photo
              </span>
            </div>

          </div>


          <div className="passport-settings">

            <div className="setting-group">

              <label>
                Photo Size
              </label>

              <select
                value={size}
                onChange={(e) =>
                  setSize(e.target.value)
                }
              >
                <option value="35x45">
                  35 × 45 mm
                </option>

                <option value="2x2">
                  2 × 2 inch
                </option>

                <option value="30x40">
                  30 × 40 mm
                </option>
              </select>

            </div>


            <div className="setting-group">

              <label>
                Number of Copies
              </label>

              <select
                value={copies}
                onChange={(e) =>
                  setCopies(Number(e.target.value))
                }
              >
                <option value="4">4 Photos</option>
                <option value="6">6 Photos</option>
                <option value="8">8 Photos</option>
                <option value="10">10 Photos</option>
                <option value="12">12 Photos</option>
              </select>

            </div>

          </div>


          <div className="passport-sheet">

            <div className="sheet-header">
              <div>
                <h3>Print Preview</h3>

                <p>
                  {size === "35x45"
                    ? "35 × 45 mm"
                    : size === "2x2"
                    ? "2 × 2 inch"
                    : "30 × 40 mm"}
                </p>
              </div>

              <span>
                A4 Sheet
              </span>
            </div>


            <div className="photo-grid">

              {Array.from({ length: copies }).map(
                (_, index) => (
                  <div
                    className="passport-copy"
                    key={index}
                  >
                    <img
                      src={preview}
                      alt={`Copy ${index + 1}`}
                    />
                  </div>
                )
              )}

            </div>

          </div>


          <div className="passport-actions">

            <button
              className="passport-download"
              onClick={downloadPhoto}
            >
              ↓ Download Photo
            </button>

            <button
              className="passport-reset"
              onClick={reset}
            >
              Reset
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default PassportPhotoMaker;