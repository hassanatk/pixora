import { useState } from "react";
import { jsPDF } from "jspdf";
import "./ImageToPDF.css";

function ImageToPDF() {
  const [images, setImages] = useState([]);
  const [generating, setGenerating] = useState(false);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);

    const validFiles = files.filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length === 0) {
      alert("Please select valid image files.");
      return;
    }

    const newImages = validFiles.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
    }));

    setImages((prev) => [...prev, ...newImages]);

    e.target.value = "";
  };

  const removeImage = (id) => {
    setImages((prev) => {
      const image = prev.find((item) => item.id === id);

      if (image) {
        URL.revokeObjectURL(image.url);
      }

      return prev.filter((item) => item.id !== id);
    });
  };

  const moveUp = (index) => {
    if (index === 0) return;

    setImages((prev) => {
      const updated = [...prev];

      [updated[index - 1], updated[index]] = [
        updated[index],
        updated[index - 1],
      ];

      return updated;
    });
  };

  const moveDown = (index) => {
    if (index === images.length - 1) return;

    setImages((prev) => {
      const updated = [...prev];

      [updated[index], updated[index + 1]] = [
        updated[index + 1],
        updated[index],
      ];

      return updated;
    });
  };

  const generatePDF = async () => {
    if (images.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    setGenerating(true);

    try {
      const pdf = new jsPDF("p", "mm", "a4");

      for (let i = 0; i < images.length; i++) {
        const image = images[i];

        const img = new Image();

        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = image.url;
        });

        const pageWidth = 210;
        const pageHeight = 297;

        const margin = 10;

        const maxWidth = pageWidth - margin * 2;
        const maxHeight = pageHeight - margin * 2;

        const imageRatio = img.width / img.height;

        let width = maxWidth;
        let height = width / imageRatio;

        if (height > maxHeight) {
          height = maxHeight;
          width = height * imageRatio;
        }

        const x = (pageWidth - width) / 2;
        const y = (pageHeight - height) / 2;

        if (i > 0) {
          pdf.addPage();
        }

        pdf.addImage(
          image.url,
          "JPEG",
          x,
          y,
          width,
          height
        );
      }

      pdf.save("pixora-images.pdf");
    } catch (error) {
      console.error(error);
      alert("Something went wrong while creating the PDF.");
    } finally {
      setGenerating(false);
    }
  };

  const reset = () => {
    images.forEach((image) => {
      URL.revokeObjectURL(image.url);
    });

    setImages([]);
  };

  return (
    <div className="image-pdf-tool">

      <div className="image-pdf-header">
        <div className="image-pdf-icon">📄</div>

        <div>
          <h1>Image to PDF</h1>

          <p>
            Convert one or multiple images into a PDF document.
            Everything is processed directly in your browser.
          </p>
        </div>
      </div>

      {images.length === 0 && (
        <label className="image-pdf-upload">

          <div className="upload-cloud">☁️</div>

          <h3>Upload your images</h3>

          <p>
            Select one or multiple images from your device
          </p>

          <span className="upload-button">
            Choose Images
          </span>

          <small>
            JPG, JPEG, PNG or WebP
          </small>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleUpload}
            hidden
          />

        </label>
      )}

      {images.length > 0 && (
        <div className="image-pdf-workspace">

          <div className="workspace-top">
            <div>
              <h2>Your Images</h2>

              <p>
                {images.length}{" "}
                {images.length === 1 ? "image" : "images"}{" "}
                selected
              </p>
            </div>

            <label className="add-images-button">
              + Add Images

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleUpload}
                hidden
              />
            </label>
          </div>

          <div className="image-list">

            {images.map((image, index) => (
              <div
                className="image-pdf-item"
                key={image.id}
              >

                <div className="image-number">
                  {index + 1}
                </div>

                <div className="image-thumbnail">
                  <img
                    src={image.url}
                    alt={image.file.name}
                  />
                </div>

                <div className="image-details">
                  <strong>{image.file.name}</strong>

                  <span>
                    {(image.file.size / 1024).toFixed(1)} KB
                  </span>
                </div>

                <div className="image-controls">

                  <button
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    title="Move up"
                  >
                    ↑
                  </button>

                  <button
                    onClick={() => moveDown(index)}
                    disabled={index === images.length - 1}
                    title="Move down"
                  >
                    ↓
                  </button>

                  <button
                    className="remove-image"
                    onClick={() => removeImage(image.id)}
                    title="Remove"
                  >
                    ×
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="pdf-actions">

            <button
              className="generate-pdf-button"
              onClick={generatePDF}
              disabled={generating}
            >
              {generating
                ? "Creating PDF..."
                : "📄 Create PDF"}
            </button>

            <button
              className="pdf-reset-button"
              onClick={reset}
              disabled={generating}
            >
              Reset
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default ImageToPDF;