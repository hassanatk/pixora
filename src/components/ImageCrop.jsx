import { useRef, useState } from "react";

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

  const [interaction, setInteraction] = useState(null);
  const [croppedUrl, setCroppedUrl] = useState("");

  /* =========================================================
     UPLOAD
  ========================================================= */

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
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      setFile(selectedFile);
      setImageSrc(url);

      setImageSize({
        width,
        height,
      });

      /* Start with 80% crop */

      const initialWidth = width * 0.8;
      const initialHeight = height * 0.8;

      setCrop({
        x: (width - initialWidth) / 2,
        y: (height - initialHeight) / 2,
        width: initialWidth,
        height: initialHeight,
      });

      setCroppedUrl("");
      setInteraction(null);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert("Unable to load this image.");
    };

    img.src = url;
  };

  /* =========================================================
     RESET
  ========================================================= */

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

    setInteraction(null);
  };

  /* =========================================================
     POINTER → IMAGE COORDINATES
  ========================================================= */

  const getPointerPosition = (e) => {
    if (!containerRef.current) {
      return {
        x: 0,
        y: 0,
      };
    }

    const rect =
      containerRef.current.getBoundingClientRect();

    if (!rect.width || !rect.height) {
      return {
        x: 0,
        y: 0,
      };
    }

    const scaleX =
      imageSize.width / rect.width;

    const scaleY =
      imageSize.height / rect.height;

    let x =
      (e.clientX - rect.left) * scaleX;

    let y =
      (e.clientY - rect.top) * scaleY;

    /* Keep pointer inside image */

    x = Math.max(
      0,
      Math.min(x, imageSize.width)
    );

    y = Math.max(
      0,
      Math.min(y, imageSize.height)
    );

    return {
      x,
      y,
    };
  };

  /* =========================================================
     START DRAG
  ========================================================= */

  const handlePointerDown = (e) => {
    if (!imageSize.width || !imageSize.height) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const position = getPointerPosition(e);

    const inside =
      position.x >= crop.x &&
      position.x <= crop.x + crop.width &&
      position.y >= crop.y &&
      position.y <= crop.y + crop.height;

    if (!inside) return;

    setInteraction({
      type: "drag",

      startX: position.x,
      startY: position.y,

      cropX: crop.x,
      cropY: crop.y,
    });

    e.currentTarget.setPointerCapture?.(
      e.pointerId
    );
  };

  /* =========================================================
     START RESIZE
  ========================================================= */

  const handleResizeStart = (e) => {
    if (!imageSize.width || !imageSize.height) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const position = getPointerPosition(e);

    setInteraction({
      type: "resize",

      startX: position.x,
      startY: position.y,

      cropX: crop.x,
      cropY: crop.y,

      width: crop.width,
      height: crop.height,
    });

    e.currentTarget.setPointerCapture?.(
      e.pointerId
    );
  };

  /* =========================================================
     POINTER MOVE
  ========================================================= */

  const handlePointerMove = (e) => {
    if (
      !interaction ||
      !imageSize.width ||
      !imageSize.height
    ) {
      return;
    }

    e.preventDefault();

    const position = getPointerPosition(e);

    /* =====================================================
       DRAG CROP BOX
    ===================================================== */

    if (interaction.type === "drag") {
      let newX =
        interaction.cropX +
        (position.x - interaction.startX);

      let newY =
        interaction.cropY +
        (position.y - interaction.startY);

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

      return;
    }

    /* =====================================================
       RESIZE CROP BOX
    ===================================================== */

    if (interaction.type === "resize") {
      const minSize = Math.min(
        80,
        imageSize.width,
        imageSize.height
      );

      let newWidth =
        interaction.width +
        (position.x - interaction.startX);

      let newHeight =
        interaction.height +
        (position.y - interaction.startY);

      /* Minimum size */

      newWidth = Math.max(
        minSize,
        newWidth
      );

      newHeight = Math.max(
        minSize,
        newHeight
      );

      /* Don't go outside image */

      newWidth = Math.min(
        newWidth,
        imageSize.width - interaction.cropX
      );

      newHeight = Math.min(
        newHeight,
        imageSize.height - interaction.cropY
      );

      setCrop((previous) => ({
        ...previous,
        width: newWidth,
        height: newHeight,
      }));
    }
  };

  /* =========================================================
     POINTER UP
  ========================================================= */

  const handlePointerUp = (e) => {
    if (e?.currentTarget?.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(
          e.pointerId
        );
      } catch {
        /* Pointer may already be released */
      }
    }

    setInteraction(null);
  };

  /* =========================================================
     CROP IMAGE
  ========================================================= */

  const cropImage = () => {
    if (!imageSrc) {
      alert("Please upload an image first.");
      return;
    }

    if (
      crop.width <= 0 ||
      crop.height <= 0
    ) {
      alert("Please select a valid crop area.");
      return;
    }

    const img = new Image();

    img.onload = () => {
      const canvas =
        document.createElement("canvas");

      const outputWidth =
        Math.round(crop.width);

      const outputHeight =
        Math.round(crop.height);

      canvas.width = outputWidth;
      canvas.height = outputHeight;

      const ctx =
        canvas.getContext("2d");

      if (!ctx) {
        alert(
          "Your browser does not support canvas."
        );

        return;
      }

      ctx.drawImage(
        img,

        Math.round(crop.x),
        Math.round(crop.y),

        outputWidth,
        outputHeight,

        0,
        0,

        outputWidth,
        outputHeight
      );

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Crop failed.");
            return;
          }

          if (croppedUrl) {
            URL.revokeObjectURL(
              croppedUrl
            );
          }

          const url =
            URL.createObjectURL(blob);

          setCroppedUrl(url);
        },
        "image/jpeg",
        0.92
      );
    };

    img.onerror = () => {
      alert("Unable to process this image.");
    };

    img.src = imageSrc;
  };

  /* =========================================================
     DOWNLOAD
  ========================================================= */

  const downloadImage = () => {
    if (!croppedUrl) {
      alert("Crop the image first.");
      return;
    }

    const link =
      document.createElement("a");

    link.href = croppedUrl;

    link.download =
      `pixora-cropped-${Date.now()}.jpg`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <div className="resize-tool image-crop-tool">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <h1>
        Image Crop
      </h1>

      <p className="tool-subtitle">
        Select an area of your image and crop it instantly.
      </p>

      {/* =====================================================
          UPLOAD
      ===================================================== */}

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

      {/* =====================================================
          EDITOR
      ===================================================== */}

      {file && (
        <>

          <div
            className="crop-editor"
            ref={containerRef}

            style={{
              aspectRatio:
                `${imageSize.width} / ${imageSize.height}`,
            }}

            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >

            {/* IMAGE */}

            <img
              src={imageSrc}
              alt="Crop editor"
              draggable="false"
            />

            {/* =================================================
                CROP BOX
            ================================================= */}

            <div
              className="crop-overlay"

              style={{
                left:
                  `${(crop.x / imageSize.width) * 100}%`,

                top:
                  `${(crop.y / imageSize.height) * 100}%`,

                width:
                  `${(crop.width / imageSize.width) * 100}%`,

                height:
                  `${(crop.height / imageSize.height) * 100}%`,
              }}

              onPointerDown={handlePointerDown}
            >

              {/* =================================================
                  GRID
              ================================================= */}

              <div className="crop-grid">

                <span />
                <span />
                <span />
                <span />

              </div>

              {/* =================================================
                  CORNER HANDLES
              ================================================= */}

              <div
                className="crop-corner top-left"
              />

              <div
                className="crop-corner top-right"
              />

              <div
                className="crop-corner bottom-left"
              />

              <div
                className="crop-corner bottom-right"

                onPointerDown={
                  handleResizeStart
                }
              />

            </div>

          </div>

          {/* =====================================================
              INFO
          ===================================================== */}

          <div className="crop-info">

            <div>

              <strong>
                Crop Area
              </strong>

              <span>
                {Math.round(crop.width)}
                {" × "}
                {Math.round(crop.height)}
                {" px"}
              </span>

            </div>

            <div>

              <strong>
                Original
              </strong>

              <span>
                {imageSize.width}
                {" × "}
                {imageSize.height}
                {" px"}
              </span>

            </div>

          </div>

          {/* =====================================================
              BUTTONS
          ===================================================== */}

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

          {/* =====================================================
              RESULT
          ===================================================== */}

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