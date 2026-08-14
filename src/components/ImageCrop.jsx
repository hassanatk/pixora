import { useEffect, useRef, useState } from "react";

function ImageCrop() {
  const containerRef = useRef(null);

  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState("");
  const [imageSize, setImageSize] = useState({
    width: 0,
    height: 0,
  });

  const [crop, setCrop] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const [startPoint, setStartPoint] = useState(null);

  const [croppedUrl, setCroppedUrl] = useState("");

  /* =========================
     UPLOAD IMAGE
  ========================= */

  const handleUpload = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    const url = URL.createObjectURL(selectedFile);

    const img = new Image();

    img.onload = () => {
      setFile(selectedFile);
      setImageSrc(url);

      setImageSize({
        width: img.width,
        height: img.height,
      });

      const initialWidth = Math.min(img.width, 600);
      const scale = initialWidth / img.width;
      const initialHeight = img.height * scale;

      setCrop({
        x: 0,
        y: 0,
        width: initialWidth,
        height: initialHeight,
      });

      setCroppedUrl("");
    };

    img.src = url;
  };

  /* =========================
     RESET
  ========================= */

  const reset = () => {
    if (imageSrc) {
      URL.revokeObjectURL(imageSrc);
    }

    if (croppedUrl) {
      URL.revokeObjectURL(croppedUrl);
    }

    setFile(null);
    setImageSrc("");
    setCroppedUrl("");

    setImageSize({
      width: 0,
      height: 0,
    });

    setCrop({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    });
  };

  /* =========================
     START DRAG
  ========================= */

  const handleMouseDown = (e) => {
    e.preventDefault();

    const rect = containerRef.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (
      mouseX >= crop.x &&
      mouseX <= crop.x + crop.width &&
      mouseY >= crop.y &&
      mouseY <= crop.y + crop.height
    ) {
      setDragging(true);

      setStartPoint({
        mouseX,
        mouseY,
        cropX: crop.x,
        cropY: crop.y,
      });
    }
  };

  /* =========================
     MOVE CROP
  ========================= */

  const handleMouseMove = (e) => {
    if (!dragging || !startPoint) return;

    const rect = containerRef.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let newX =
      startPoint.cropX +
      (mouseX - startPoint.mouseX);

    let newY =
      startPoint.cropY +
      (mouseY - startPoint.mouseY);

    newX = Math.max(
      0,
      Math.min(
        newX,
        imageSize.width - crop.width
      )
    );

    newY = Math.max(
      0,
      Math.min(
        newY,
        imageSize.height - crop.height
      )
    );

    setCrop((previous) => ({
      ...previous,
      x: newX,
      y: newY,
    }));
  };

  /* =========================
     STOP DRAG
  ========================= */

  const handleMouseUp = () => {
    setDragging(false);
    setResizing(false);
    setStartPoint(null);
  };

  /* =========================
     RESIZE FROM CORNER
  ========================= */

  const handleResizeStart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const rect = containerRef.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setResizing(true);

    setStartPoint({
      mouseX,
      mouseY,
      width: crop.width,
      height: crop.height,
    });
  };

  const handleResizeMove = (e) => {
    if (!resizing || !startPoint) return;

    const rect = containerRef.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let newWidth =
      startPoint.width +
      (mouseX - startPoint.mouseX);

    let newHeight =
      startPoint.height +
      (mouseY - startPoint.mouseY);

    newWidth = Math.max(50, newWidth);
    newHeight = Math.max(50, newHeight);

    newWidth = Math.min(
      newWidth,
      imageSize.width - crop.x
    );

    newHeight = Math.min(
      newHeight,
      imageSize.height - crop.y
    );

    setCrop((previous) => ({
      ...previous,
      width: newWidth,
      height: newHeight,
    }));
  };

  /* =========================
     GLOBAL MOUSE EVENTS
  ========================= */

  useEffect(() => {
    const move = (e) => {
      handleMouseMove(e);
      handleResizeMove(e);
    };

    const up = () => {
      handleMouseUp();
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  });

  /* =========================
     CROP IMAGE
  ========================= */

  const cropImage = () => {
    if (!imageSrc) {
      alert("Please upload an image first.");
      return;
    }

    const img = new Image();

    img.onload = () => {
      const displayWidth = imageSize.width;
      const displayHeight = imageSize.height;

      const scaleX = img.width / displayWidth;
      const scaleY = img.height / displayHeight;

      const canvas = document.createElement("canvas");

      canvas.width = Math.round(
        crop.width * scaleX
      );

      canvas.height = Math.round(
        crop.height * scaleY
      );

      const ctx = canvas.getContext("2d");

      if (!ctx) {
        alert("Your browser does not support canvas.");
        return;
      }

      ctx.drawImage(
        img,

        crop.x * scaleX,
        crop.y * scaleY,

        crop.width * scaleX,
        crop.height * scaleY,

        0,
        0,

        canvas.width,
        canvas.height
      );

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Crop failed.");
            return;
          }

          if (croppedUrl) {
            URL.revokeObjectURL(croppedUrl);
          }

          const url = URL.createObjectURL(blob);

          setCroppedUrl(url);
        },
        "image/jpeg",
        0.92
      );
    };

    img.src = imageSrc;
  };

  /* =========================
     DOWNLOAD
  ========================= */

  const downloadImage = () => {
    if (!croppedUrl) {
      alert("Crop the image first.");
      return;
    }

    const link = document.createElement("a");

    link.href = croppedUrl;

    link.download = `pixora-cropped-${Date.now()}.jpg`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <div className="resize-tool">

      <h1>Image Crop</h1>

      <p className="tool-subtitle">
        Select an area of your image and crop it instantly.
      </p>

      {!file && (
        <label className="upload-box">

          <span className="upload-icon">
            ✂️
          </span>

          <strong>
            Choose an image
          </strong>

          <span>
            JPG, JPEG, PNG, WebP and other common formats
          </span>

          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            hidden
          />

        </label>
      )}

      {file && (
        <>
          <div
            className="crop-editor"
            ref={containerRef}
            style={{
              width: imageSize.width,
              height: imageSize.height,
            }}
            onMouseDown={handleMouseDown}
          >

            <img
              src={imageSrc}
              alt="Crop editor"
              draggable="false"
            />

            <div
              className="crop-overlay"
              style={{
                left: crop.x,
                top: crop.y,
                width: crop.width,
                height: crop.height,
              }}
            >

              <div className="crop-grid">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div
                className="crop-handle"
                onMouseDown={handleResizeStart}
              />

            </div>

          </div>

          <div className="crop-info">

            <div>
              <strong>
                Crop Area
              </strong>

              <span>
                {Math.round(crop.width)} ×{" "}
                {Math.round(crop.height)} px
              </span>
            </div>

            <div>
              <strong>
                Original
              </strong>

              <span>
                {imageSize.width} ×{" "}
                {imageSize.height} px
              </span>
            </div>

          </div>

          <div className="button-row">

            <button
              className="primary-button"
              onClick={cropImage}
            >
              Crop Image
            </button>

            <button
              className="download-button"
              onClick={downloadImage}
              disabled={!croppedUrl}
            >
              Download
            </button>

            <button
              className="secondary-button"
              onClick={reset}
            >
              Reset
            </button>

          </div>

          {croppedUrl && (
            <div className="result-box">

              <h2>
                Crop Complete
              </h2>

              <img
                src={croppedUrl}
                alt="Cropped result"
                className="cropped-result"
              />

              <p>
                Your cropped image is ready to download.
              </p>

            </div>
          )}

        </>
      )}

    </div>
  );
}

export default ImageCrop;