import { useEffect, useRef, useState } from "react";

function ImageResize() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [keepRatio, setKeepRatio] = useState(true);

  const [originalWidth, setOriginalWidth] = useState(0);
  const [originalHeight, setOriginalHeight] = useState(0);

  const [resizedBlob, setResizedBlob] = useState(null);
  const [resizedPreview, setResizedPreview] = useState("");

  const [isResizing, setIsResizing] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const aspectRatio =
    originalWidth > 0 && originalHeight > 0
      ? originalWidth / originalHeight
      : 1;

  // Cleanup URLs
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (resizedPreview) URL.revokeObjectURL(resizedPreview);
    };
  }, [preview, resizedPreview]);

  // =========================
  // UPLOAD
  // =========================

  const handleUpload = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    setError("");

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    const img = new Image();

    img.onload = () => {
      if (preview) URL.revokeObjectURL(preview);

      setFile(selectedFile);
      setPreview(imageUrl);

      setOriginalWidth(img.naturalWidth);
      setOriginalHeight(img.naturalHeight);

      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);

      setResizedBlob(null);

      if (resizedPreview) {
        URL.revokeObjectURL(resizedPreview);
      }

      setResizedPreview("");
    };

    img.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      setError("Could not load this image.");
    };

    img.src = imageUrl;
  };

  // =========================
  // WIDTH
  // =========================

  const handleWidthChange = (value) => {
    setError("");
    setWidth(value);

    if (keepRatio && value && aspectRatio) {
      const newHeight = Math.round(Number(value) / aspectRatio);

      if (newHeight > 0) {
        setHeight(newHeight);
      }
    }
  };

  // =========================
  // HEIGHT
  // =========================

  const handleHeightChange = (value) => {
    setError("");
    setHeight(value);

    if (keepRatio && value && aspectRatio) {
      const newWidth = Math.round(Number(value) * aspectRatio);

      if (newWidth > 0) {
        setWidth(newWidth);
      }
    }
  };

  // =========================
  // RESIZE
  // =========================

  const resizeImage = () => {
    if (!file || !preview) {
      setError("Please upload an image first.");
      return;
    }

    const newWidth = Number(width);
    const newHeight = Number(height);

    if (
      !Number.isFinite(newWidth) ||
      !Number.isFinite(newHeight) ||
      newWidth <= 0 ||
      newHeight <= 0
    ) {
      setError("Please enter a valid width and height.");
      return;
    }

    if (newWidth > 10000 || newHeight > 10000) {
      setError("Maximum supported dimension is 10,000 × 10,000 pixels.");
      return;
    }

    setError("");
    setIsResizing(true);

    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");

      canvas.width = newWidth;
      canvas.height = newHeight;

      const ctx = canvas.getContext("2d");

      if (!ctx) {
        setError("Your browser does not support image resizing.");
        setIsResizing(false);
        return;
      }

      // Better image quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.drawImage(
        img,
        0,
        0,
        newWidth,
        newHeight
      );

      // Preserve original format
      const outputType = file.type || "image/jpeg";

      const supportedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
      ];

      const finalType = supportedTypes.includes(outputType)
        ? outputType
        : "image/png";

      canvas.toBlob(
        (blob) => {
          setIsResizing(false);

          if (!blob) {
            setError("Image resize failed. Please try again.");
            return;
          }

          if (resizedPreview) {
            URL.revokeObjectURL(resizedPreview);
          }

          const newUrl = URL.createObjectURL(blob);

          setResizedBlob(blob);
          setResizedPreview(newUrl);
        },
        finalType,
        finalType === "image/png" ? undefined : 0.92
      );
    };

    img.onerror = () => {
      setIsResizing(false);
      setError("Could not process this image.");
    };

    img.src = preview;
  };

  // =========================
  // DOWNLOAD
  // =========================

  const downloadImage = () => {
    if (!resizedBlob || !resizedPreview) {
      setError("Please resize the image first.");
      return;
    }

    const extension =
      resizedBlob.type === "image/png"
        ? "png"
        : resizedBlob.type === "image/webp"
        ? "webp"
        : "jpg";

    const link = document.createElement("a");

    link.href = resizedPreview;
    link.download = `pixora-resized-${width}x${height}.${extension}`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // =========================
  // RESET
  // =========================

  const reset = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    if (resizedPreview) {
      URL.revokeObjectURL(resizedPreview);
    }

    setFile(null);
    setPreview("");
    setResizedPreview("");
    setResizedBlob(null);

    setWidth("");
    setHeight("");

    setOriginalWidth(0);
    setOriginalHeight(0);

    setError("");
    setIsResizing(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =========================
  // FILE SIZE
  // =========================

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="resize-tool">
      <div className="compressor-card resize-card">

        {/* Header */}

        <div className="resize-header">

          <div className="resize-icon">
            ↔
          </div>

          <div>
            <h1>Image Resizer</h1>

            <p className="tool-description">
              Resize your image to the exact dimensions you need.
              Everything is processed directly in your browser.
            </p>
          </div>

        </div>

        {/* Upload */}

        {!file && (
          <label className="resize-upload-box">

            <div className="resize-upload-icon">
              🖼️
            </div>

            <strong>Choose an image</strong>

            <span>
              Click to browse or drag and drop your image
            </span>

            <small>
              JPG, JPEG, PNG or WebP
            </small>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/*"
              onChange={handleUpload}
              hidden
            />

          </label>
        )}

        {/* Editor */}

        {file && (
          <>

            {/* Preview */}

            <div className="resize-preview">

              <img
                src={resizedPreview || preview}
                alt="Resize preview"
              />

            </div>

            {/* File Information */}

            <div className="resize-file-info">

              <div>
                <span className="resize-info-label">
                  File
                </span>

                <strong>
                  {file.name}
                </strong>
              </div>

              <div>
                <span className="resize-info-label">
                  Original size
                </span>

                <strong>
                  {originalWidth} × {originalHeight}px
                </strong>
              </div>

              <div>
                <span className="resize-info-label">
                  File size
                </span>

                <strong>
                  {formatFileSize(file.size)}
                </strong>
              </div>

            </div>

            {/* Dimensions */}

            <div className="resize-settings">

              <div className="resize-input-group">

                <label htmlFor="resize-width">
                  Width
                </label>

                <div className="resize-input-wrapper">

                  <input
                    id="resize-width"
                    type="number"
                    min="1"
                    max="10000"
                    value={width}
                    onChange={(e) =>
                      handleWidthChange(e.target.value)
                    }
                  />

                  <span>px</span>

                </div>

              </div>

              <div className="resize-input-group">

                <label htmlFor="resize-height">
                  Height
                </label>

                <div className="resize-input-wrapper">

                  <input
                    id="resize-height"
                    type="number"
                    min="1"
                    max="10000"
                    value={height}
                    onChange={(e) =>
                      handleHeightChange(e.target.value)
                    }
                  />

                  <span>px</span>

                </div>

              </div>

            </div>

            {/* Ratio */}

            <label className="ratio-option">

              <input
                type="checkbox"
                checked={keepRatio}
                onChange={(e) =>
                  setKeepRatio(e.target.checked)
                }
              />

              <span>
                Keep aspect ratio
              </span>

              <small>
                {originalWidth} : {originalHeight}
              </small>

            </label>

            {/* Error */}

            {error && (
              <div className="resize-error">
                ⚠ {error}
              </div>
            )}

            {/* Buttons */}

            <div className="resize-actions">

              <button
                className="primary-button"
                onClick={resizeImage}
                disabled={isResizing}
              >
                {isResizing
                  ? "Resizing..."
                  : "Resize Image"}
              </button>

              <button
                className="download-button"
                onClick={downloadImage}
                disabled={!resizedBlob}
              >
                Download
              </button>

              <button
                className="secondary-button"
                onClick={reset}
              >
                Start Over
              </button>

            </div>

            {/* Result */}

            {resizedBlob && (
              <div className="resize-result">

                <div className="resize-result-icon">
                  ✓
                </div>

                <div className="resize-result-content">

                  <h2>
                    Image resized successfully
                  </h2>

                  <p>
                    New dimensions:{" "}
                    <strong>
                      {width} × {height}px
                    </strong>
                  </p>

                  <p>
                    New file size:{" "}
                    <strong>
                      {formatFileSize(resizedBlob.size)}
                    </strong>
                  </p>

                </div>

              </div>
            )}

          </>
        )}

      </div>
    </div>
  );
}

export default ImageResize;