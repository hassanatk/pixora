import { useState } from "react";
import "./PrintSizeCalculator.css";

function PrintSizeCalculator() {
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [dpi, setDpi] = useState("300");
  const [unit, setUnit] = useState("inch");
  const [result, setResult] = useState(null);

  const calculateSize = () => {
    const w = Number(width);
    const h = Number(height);
    const d = Number(dpi);

    if (!w || !h || !d || w <= 0 || h <= 0 || d <= 0) {
      alert("Please enter valid values.");
      return;
    }

    const widthInches = w / d;
    const heightInches = h / d;

    setResult({
      inchesWidth: widthInches,
      inchesHeight: heightInches,
      cmWidth: widthInches * 2.54,
      cmHeight: heightInches * 2.54,
      mmWidth: widthInches * 25.4,
      mmHeight: heightInches * 25.4,
    });
  };

  const reset = () => {
    setWidth("");
    setHeight("");
    setDpi("300");
    setUnit("inch");
    setResult(null);
  };

  const format = (value) => value.toFixed(2);

  return (
    <div className="print-calculator">

      <div className="print-header">
        <div className="print-icon">📐</div>

        <div>
          <h1>Print Size Calculator</h1>

          <p>
            Calculate the physical print size of an image using its
            pixel dimensions and DPI.
          </p>
        </div>
      </div>

      <div className="calculator-card">

        <div className="calculator-section">

          <h3>Image Dimensions</h3>

          <p className="section-description">
            Enter your image resolution in pixels.
          </p>

          <div className="dimension-grid">

            <div className="input-group">
              <label>Width</label>

              <div className="input-with-unit">
                <input
                  type="number"
                  min="1"
                  placeholder="Example: 3000"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                />

                <span>px</span>
              </div>
            </div>

            <div className="input-group">
              <label>Height</label>

              <div className="input-with-unit">
                <input
                  type="number"
                  min="1"
                  placeholder="Example: 2000"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />

                <span>px</span>
              </div>
            </div>

          </div>
        </div>


        <div className="calculator-section">

          <div className="dpi-header">
            <div>
              <h3>Print Quality</h3>

              <p className="section-description">
                Choose the DPI for your print.
              </p>
            </div>

            <span className="dpi-badge">
              {dpi} DPI
            </span>
          </div>

          <input
            className="dpi-slider"
            type="range"
            min="72"
            max="600"
            step="1"
            value={dpi}
            onChange={(e) => setDpi(e.target.value)}
          />

          <div className="dpi-labels">
            <span>72 DPI</span>
            <span>300 DPI</span>
            <span>600 DPI</span>
          </div>

          <div className="dpi-input">
            <label>DPI</label>

            <input
              type="number"
              min="1"
              value={dpi}
              onChange={(e) => setDpi(e.target.value)}
            />
          </div>

        </div>


        <div className="unit-section">

          <h3>Display Unit</h3>

          <div className="unit-buttons">

            <button
              className={unit === "inch" ? "active" : ""}
              onClick={() => setUnit("inch")}
            >
              Inches
            </button>

            <button
              className={unit === "cm" ? "active" : ""}
              onClick={() => setUnit("cm")}
            >
              Centimeters
            </button>

            <button
              className={unit === "mm" ? "active" : ""}
              onClick={() => setUnit("mm")}
            >
              Millimeters
            </button>

          </div>

        </div>


        <div className="calculator-actions">

          <button
            className="calculate-button"
            onClick={calculateSize}
          >
            📐 Calculate Print Size
          </button>

          <button
            className="calculator-reset"
            onClick={reset}
          >
            Reset
          </button>

        </div>

      </div>


      {result && (
        <div className="print-result">

          <div className="result-title">
            <span className="result-success">
              ✓ Calculated
            </span>

            <h2>Recommended Print Size</h2>

            <p>
              Based on {width} × {height} pixels at {dpi} DPI.
            </p>
          </div>


          <div className="main-result">

            <strong>
              {unit === "inch" &&
                `${format(result.inchesWidth)} × ${format(
                  result.inchesHeight
                )} in`}

              {unit === "cm" &&
                `${format(result.cmWidth)} × ${format(
                  result.cmHeight
                )} cm`}

              {unit === "mm" &&
                `${format(result.mmWidth)} × ${format(
                  result.mmHeight
                )} mm`}
            </strong>

          </div>


          <div className="result-grid">

            <div className="result-box">
              <span>Inches</span>

              <strong>
                {format(result.inchesWidth)} ×{" "}
                {format(result.inchesHeight)}
              </strong>

              <small>in</small>
            </div>

            <div className="result-box">
              <span>Centimeters</span>

              <strong>
                {format(result.cmWidth)} ×{" "}
                {format(result.cmHeight)}
              </strong>

              <small>cm</small>
            </div>

            <div className="result-box">
              <span>Millimeters</span>

              <strong>
                {format(result.mmWidth)} ×{" "}
                {format(result.mmHeight)}
              </strong>

              <small>mm</small>
            </div>

          </div>

        </div>
      )}


      <div className="print-note">
        💡 Print size is calculated using the formula:
        pixels ÷ DPI = inches.
      </div>

    </div>
  );
}

export default PrintSizeCalculator;