// import { useEffect, useState } from "react";

// function ImageCompress() {
//   const [file, setFile] = useState(null);
//   const [preview, setPreview] = useState("");
//   const [quality, setQuality] = useState(70);
//   const [compressedUrl, setCompressedUrl] = useState("");
//   const [compressedSize, setCompressedSize] = useState(null);
//   const [processing, setProcessing] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     return () => {
//       if (preview) URL.revokeObjectURL(preview);
//       if (compressedUrl) URL.revokeObjectURL(compressedUrl);
//     };
//   }, [preview, compressedUrl]);

//   const handleFile = (selectedFile) => {
//     if (!selectedFile) return;

//     setError("");

//     if (!selectedFile.type.startsWith("image/")) {
//       setError("Please select a valid image file.");
//       return;
//     }

//     const previewUrl = URL.createObjectURL(selectedFile);

//     setFile(selectedFile);
//     setPreview(previewUrl);
//     setCompressedUrl("");
//     setCompressedSize(null);
//   };

//   const handleInputChange = (e) => {
//     handleFile(e.target.files?.[0]);
//   };

//   const compressImage = () => {
//     if (!file) {
//       setError("Please upload an image first.");
//       return;
//     }

//     setProcessing(true);
//     setError("");
//     setCompressedUrl("");
//     setCompressedSize(null);

//     const image = new Image();
//     const imageUrl = URL.createObjectURL(file);

//     image.onload = () => {
//       const canvas = document.createElement("canvas");
//       const ctx = canvas.getContext("2d");

//       if (!ctx) {
//         setError("Your browser could not process this image.");
//         setProcessing(false);
//         URL.revokeObjectURL(imageUrl);
//         return;
//       }

//       canvas.width = image.naturalWidth;
//       canvas.height = image.naturalHeight;

//       ctx.drawImage(
//         image,
//         0,
//         0,
//         image.naturalWidth,
//         image.naturalHeight
//       );

//       canvas.toBlob(
//         (blob) => {
//           URL.revokeObjectURL(imageUrl);

//           if (!blob) {
//             setError("Compression failed. Please try another image.");
//             setProcessing(false);
//             return;
//           }

//           const resultUrl = URL.createObjectURL(blob);

//           setCompressedUrl(resultUrl);
//           setCompressedSize(blob.size);
//           setProcessing(false);
//         },
//         "image/jpeg",
//         quality / 100
//       );
//     };

//     image.onerror = () => {
//       URL.revokeObjectURL(imageUrl);
//       setError("This image could not be processed.");
//       setProcessing(false);
//     };

//     image.src = imageUrl;
//   };

//   const downloadImage = () => {
//     if (!compressedUrl || !file) return;

//     const originalName = file.name.replace(/\.[^/.]+$/, "");

//     const link = document.createElement("a");
//     link.href = compressedUrl;
//     link.download = `pixora-compressed-${originalName}.jpg`;

//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const reset = () => {
//     if (preview) URL.revokeObjectURL(preview);
//     if (compressedUrl) URL.revokeObjectURL(compressedUrl);

//     setFile(null);
//     setPreview("");
//     setCompressedUrl("");
//     setCompressedSize(null);
//     setQuality(70);
//     setError("");
//     setProcessing(false);
//   };

//   const formatSize = (bytes) => {
//     if (!bytes) return "0 KB";

//     if (bytes < 1024) {
//       return `${bytes} B`;
//     }

//     if (bytes < 1024 * 1024) {
//       return `${(bytes / 1024).toFixed(1)} KB`;
//     }

//     return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
//   };

//   const getReduction = () => {
//     if (!file || !compressedSize) return 0;

//     return Math.max(
//       0,
//       Math.round(((file.size - compressedSize) / file.size) * 100)
//     );
//   };

//   return (
//     <div className="compressor-page">
//       <div className="compressor-card">
//         <h1>Image Compressor</h1>

//         <p className="tool-description">
//           Reduce image file size while keeping good visual quality.
//         </p>

//         {error && (
//           <div className="error-message">
//             {error}
//           </div>
//         )}

//         {!file && (
//           <label className="upload-box">
//             <span className="upload-icon">📁</span>

//             <strong>Choose an image</strong>

//             <span>JPG, JPEG, PNG or WebP</span>

//             <input
//               type="file"
//               accept="image/jpeg,image/png,image/webp"
//               onChange={handleInputChange}
//               hidden
//             />
//           </label>
//         )}

//         {file && (
//           <>
//             <div className="image-preview">
//               <img
//                 src={preview}
//                 alt="Original preview"
//               />
//             </div>

//             <div className="file-info">
//               <strong>{file.name}</strong>
//               <span>
//                 Original size: {formatSize(file.size)}
//               </span>
//             </div>

//             <div className="quality-section">
//               <div className="quality-header">
//                 <label htmlFor="quality">
//                   Compression Quality
//                 </label>

//                 <strong>{quality}%</strong>
//               </div>

//               <input
//                 id="quality"
//                 type="range"
//                 min="10"
//                 max="100"
//                 value={quality}
//                 onChange={(e) =>
//                   setQuality(Number(e.target.value))
//                 }
//               />

//               <div className="quality-labels">
//                 <span>Smaller file</span>
//                 <span>Better quality</span>
//               </div>
//             </div>

//             <div className="button-row">
//               <button
//                 className="primary-button"
//                 onClick={compressImage}
//                 disabled={processing}
//               >
//                 {processing
//                   ? "Compressing..."
//                   : "Compress Image"}
//               </button>

//               <button
//                 className="secondary-button"
//                 onClick={reset}
//                 disabled={processing}
//               >
//                 Reset
//               </button>
//             </div>
//           </>
//         )}

//         {compressedUrl && (
//           <div className="result-box">
//             <h2>Compression Complete</h2>

//             <img
//               src={compressedUrl}
//               alt="Compressed preview"
//               className="result-preview"
//             />

//             <div className="compression-stats">
//               <p>
//                 Original:{" "}
//                 <strong>
//                   {formatSize(file.size)}
//                 </strong>
//               </p>

//               <p>
//                 Compressed:{" "}
//                 <strong>
//                   {formatSize(compressedSize)}
//                 </strong>
//               </p>

//               <p>
//                 Reduction:{" "}
//                 <strong>
//                   {getReduction()}%
//                 </strong>
//               </p>
//             </div>

//             <button
//               className="download-button"
//               onClick={downloadImage}
//             >
//               Download Compressed Image
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ImageCompress;



import { useState } from "react";
import "./ImageCompress.css";

function ImageCompress() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [quality, setQuality] = useState(70);
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedSize, setCompressedSize] = useState(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    setFile(selectedFile);
    setCompressedUrl("");
    setCompressedSize(null);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const compressImage = () => {
    if (!file) {
      alert("Please upload an image first.");
      return;
    }

    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = image.width;
      canvas.height = image.height;

      ctx.drawImage(image, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert("Compression failed.");
            return;
          }

          setCompressedUrl(URL.createObjectURL(blob));
          setCompressedSize(blob.size);
        },
        "image/jpeg",
        quality / 100
      );
    };

    image.src = URL.createObjectURL(file);
  };

  const downloadImage = () => {
    if (!compressedUrl) return;

    const link = document.createElement("a");
    link.href = compressedUrl;
    link.download = `pixora-compressed-${file.name.split(".")[0]}.jpg`;
    link.click();
  };

  const reset = () => {
    setFile(null);
    setPreview("");
    setCompressedUrl("");
    setCompressedSize(null);
    setQuality(70);
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="compressor-tool">

      <div className="compressor-header">
        <div className="compressor-icon">🗜️</div>

        <div>
          <h1>Image Compressor</h1>

          <p>
            Reduce image file size while keeping good visual quality.
            Your image is processed directly in your browser.
          </p>
        </div>
      </div>

      {!file && (
        <label className="compressor-upload">

          <div className="upload-icon">☁️</div>

          <h3>Drop your image here</h3>

          <p>or click to browse from your device</p>

          <span className="upload-button">
            Choose Image
          </span>

          <small>
            JPG, JPEG, PNG or WebP • Maximum 20 MB
          </small>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleInputChange}
            hidden
          />

        </label>
      )}

      {file && (
        <div className="compressor-workspace">

          <div className="original-file">

            <div className="file-preview">
              <img src={preview} alt="Original" />
            </div>

            <div className="file-details">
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


          <div className="quality-card">

            <div className="quality-top">

              <div>
                <h3>Compression Quality</h3>

                <p>
                  Lower quality creates a smaller file.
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
              onChange={(e) =>
                setQuality(Number(e.target.value))
              }
            />

            <div className="slider-labels">
              <span>Smaller file</span>
              <span>Better quality</span>
            </div>

          </div>


          <div className="compress-actions">

            <button
              className="compress-button"
              onClick={compressImage}
            >
              🗜️ Compress Image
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
        <div className="compression-result">

          <div className="result-header">

            <div>
              <span className="success-badge">
                ✓ Complete
              </span>

              <h2>Compression Complete</h2>

              <p>
                Your image has been successfully compressed.
              </p>
            </div>

          </div>


          <div className="result-content">

            <div className="result-image">
              <img
                src={compressedUrl}
                alt="Compressed"
              />
            </div>

            <div className="result-info">

              <div className="size-box">
                <span>Original</span>
                <strong>{formatSize(file.size)}</strong>
              </div>

              <div className="arrow">→</div>

              <div className="size-box">
                <span>Compressed</span>
                <strong>{formatSize(compressedSize)}</strong>
              </div>

            </div>

          </div>


          <button
            className="download-button"
            onClick={downloadImage}
          >
            ↓ Download Compressed Image
          </button>

        </div>
      )}

    </div>
  );
}

export default ImageCompress;