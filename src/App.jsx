import { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";

import ImageCompress from "./components/ImageCompress";
import ImageResize from "./components/ImageResize";
import ImageCrop from "./components/ImageCrop";
import JpgToPng from "./components/JpgToPng";
import PngToJpg from "./components/PngToJpg";
import ImageToPDF from "./components/ImageToPDF";
import MergePDF from "./components/MergePDF";
import SplitPDF from "./components/SplitPDF";
import CompressPDF from "./components/CompressPDF";
import PDFToImages from "./components/PDFToImages";
import PrintSizeCalculator from "./components/PrintSizeCalculator";
import A4Preparation from "./components/A4Preparation";
import PassportPhotoMaker from "./components/PassportPhotoMaker";

import {
  Ad300x250,
  Ad728x90,
  Ad160x300,
  NativeBanner,
  SocialBar,
} from "./components/Ads";

/* =========================
   TOOLS
========================= */

const tools = [
  {
    name: "Image Compressor",
    description: "Reduce image file size while keeping good quality.",
    category: "image",
    icon: "🗜️",
    id: "compressor",
  },
  {
    name: "Image Resizer",
    description: "Resize images to the exact dimensions you need.",
    category: "image",
    icon: "↔️",
    id: "resizer",
  },
  {
    name: "Image Crop",
    description: "Crop images to the size you need.",
    category: "image",
    icon: "✂️",
    id: "crop",
  },
  {
    name: "JPG to PNG",
    description: "Convert JPG images to PNG format.",
    category: "image",
    icon: "🖼️",
    id: "jpg-to-png",
  },
  {
    name: "PNG to JPG",
    description: "Convert PNG images to JPG format.",
    category: "image",
    icon: "🖼️",
    id: "png-to-jpg",
  },
  {
    name: "Image to PDF",
    description: "Create a PDF from one or more images.",
    category: "image",
    icon: "📄",
    id: "image-to-pdf",
  },
  {
    name: "Merge PDF",
    description: "Combine multiple PDF files into one document.",
    category: "pdf",
    icon: "📑",
    id: "merge-pdf",
  },
  {
    name: "Split PDF",
    description: "Extract selected pages from a PDF.",
    category: "pdf",
    icon: "✂️",
    id: "split-pdf",
  },
  {
    name: "Compress PDF",
    description: "Reduce PDF file size where practical.",
    category: "pdf",
    icon: "🗜️",
    id: "compress-pdf",
  },
  {
    name: "PDF to Images",
    description: "Convert PDF pages into images.",
    category: "pdf",
    icon: "🖼️",
    id: "pdf-to-images",
  },
  {
    name: "Print Size Calculator",
    description: "Calculate print dimensions using DPI.",
    category: "utility",
    icon: "📐",
    id: "print-size",
  },
  {
    name: "A4 Preparation",
    description: "Prepare images for A4 printing.",
    category: "utility",
    icon: "🖨️",
    id: "a4",
  },
  {
    name: "Passport Photo Maker",
    description: "Prepare passport and ID photos for printing.",
    category: "utility",
    icon: "🪪",
    id: "passport",
  },
];

/* =========================
   CATEGORIES
========================= */

const categories = [
  ["all", "✦ All Tools"],
  ["image", "🖼️ Image"],
  ["pdf", "📄 PDF"],
  ["utility", "🧰 Utility"],
];

/* =========================
   APP
========================= */

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [activeTool, setActiveTool] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  /* =========================
     FILTER TOOLS
  ========================= */

  const filteredTools = tools.filter((tool) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      tool.name.toLowerCase().includes(searchText) ||
      tool.description.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "all" || tool.category === category;

    return matchesSearch && matchesCategory;
  });

  /* =========================
     OPEN TOOL
  ========================= */

  const openTool = (tool) => {
    setActiveTool(tool.id);
    setMobileMenu(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================
     CLOSE TOOL
  ========================= */

  const closeTool = () => {
    setActiveTool(null);
    setMobileMenu(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================
     NAVIGATION
  ========================= */

  const goToHomeSection = (section) => {
    setActiveTool(null);
    setMobileMenu(false);

    setTimeout(() => {
      const element = document.getElementById(section);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 50);
  };

  /* =========================
     ACTIVE TOOL
  ========================= */

  const renderActiveTool = () => {
    switch (activeTool) {
      case "compressor":
        return <ImageCompress />;

      case "resizer":
        return <ImageResize />;

      case "crop":
        return <ImageCrop />;

      case "jpg-to-png":
        return <JpgToPng />;

      case "png-to-jpg":
        return <PngToJpg />;

      case "image-to-pdf":
        return <ImageToPDF />;

      case "merge-pdf":
        return <MergePDF />;

      case "split-pdf":
        return <SplitPDF />;

      case "compress-pdf":
        return <CompressPDF />;

      case "pdf-to-images":
        return <PDFToImages />;

      case "print-size":
        return <PrintSizeCalculator />;

      case "a4":
        return <A4Preparation />;

      case "passport":
        return <PassportPhotoMaker />;

      default:
        return null;
    }
  };

  return (
    <div className="app">

<SocialBar />

      {/* =========================
          NAVBAR
      ========================= */}

      <header className="pixora-navbar">

        {/* BRAND */}

        <button
          className="pixora-brand"
          onClick={closeTool}
          aria-label="Go to Pixora home"
        >
          <span className="brand-star">✦</span>

          <span className="brand-name">
            Pixora
          </span>
        </button>

        {/* DESKTOP NAVIGATION */}

        <nav className="pixora-nav">

          <button
            className="nav-link"
            onClick={() => goToHomeSection("tools")}
          >
            Tools
          </button>

          <button
            className="nav-link"
            onClick={() => goToHomeSection("categories")}
          >
            Categories
          </button>

          <button
            className="nav-link"
            onClick={() => goToHomeSection("about")}
          >
            About
          </button>

        </nav>

        {/* RIGHT SIDE */}

        <div className="navbar-actions">

          <button
            className="explore-button"
            onClick={() => goToHomeSection("tools")}
          >
            Explore Tools
            <span>→</span>
          </button>

          {/* MOBILE MENU */}

          <button
            className={`mobile-menu-button ${
              mobileMenu ? "open" : ""
            }`}
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>

        {/* MOBILE NAVIGATION */}

        {mobileMenu && (
          <div className="mobile-nav">

            <button
              onClick={() => goToHomeSection("tools")}
            >
              Tools
              <span>→</span>
            </button>

            <button
              onClick={() => goToHomeSection("categories")}
            >
              Categories
              <span>→</span>
            </button>

            <button
              onClick={() => goToHomeSection("about")}
            >
              About
              <span>→</span>
            </button>

          </div>
        )}

      </header>

      {/* =========================
          TOOL PAGE
      ========================= */}

      {activeTool ? (

        <main>

          <section className="tool-page">

            <button
              className="action-btn"
              onClick={closeTool}
              style={{ marginBottom: "25px" }}
            >
              ← Back to Pixora
            </button>

            {renderActiveTool()}

          </section>

        </main>

      ) : (

        /* =========================
           HOME PAGE
        ========================= */

        <>

          <main>

            {/* =========================
                HERO
            ========================= */}

            <section className="hero">

              <div className="hero-badge">
                ✨ Simple tools. Zero hassle.
              </div>

              <h1>
                Everyday tools,
                <br />
                <span>made simple.</span>
              </h1>

              <p>
                Resize images, compress files, work with PDFs,
                prepare photos for printing and more — all in one
                simple place.
              </p>

              <div className="search-box">

                <span>⌕</span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for a tool..."
                  aria-label="Search tools"
                />

              </div>

            </section>

<div className="ad-top">
  <Ad728x90 />
</div>

            {/* =========================
                CATEGORIES
            ========================= */}

            <section
              className="categories-section"
              id="categories"
            >

              <div className="section-heading">

                <div>

                  <p className="eyebrow">
                    EXPLORE
                  </p>

                  <h2>
                    Find the right tool
                  </h2>

                </div>

              </div>

              <div className="category-buttons">

                {categories.map(([value, label]) => (
                  <button
                    key={value}
                    className={`category ${
                      category === value ? "active" : ""
                    }`}
                    onClick={() => setCategory(value)}
                  >
                    {label}
                  </button>
                ))}

              </div>

            </section>

<div className="ad-middle">
  <Ad300x250 />
</div>

            {/* =========================
                TOOLS
            ========================= */}

            <section
              className="tools-section"
              id="tools"
            >

              <div className="tools-header">

                <div>

                  <p className="eyebrow">
                    {filteredTools.length} TOOLS
                  </p>

                  <h2>
                    Everything you need
                  </h2>

                </div>

                <span>
                  {filteredTools.length}{" "}
                  {filteredTools.length === 1
                    ? "tool"
                    : "tools"}
                </span>

              </div>

              <div className="tools-grid">

                {filteredTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    onOpen={openTool}
                  />
                ))}

              </div>

              {/* NO RESULTS */}

              {filteredTools.length === 0 && (
                <div className="no-results">

                  <div>🔎</div>

                  <h3>
                    No tools found
                  </h3>

                  <p>
                    Try another search term or choose a
                    different category.
                  </p>

                </div>
              )}

            </section>




<div className="ad-native">
  <NativeBanner />
</div>


            {/* =========================
                ABOUT PIXORA
            ========================= */}

            <section
              className="about"
              id="about"
            >

              <div className="about-card">

                <div className="about-icon">
                  ✦
                </div>

                <div className="about-content">

                  <div className="eyebrow">
                    ABOUT PIXORA
                  </div>

                  <h2>
                    Useful tools without the complicated stuff.
                  </h2>

                  <p className="about-description">
                    Pixora is designed to make everyday digital
                    tasks quick and easy. No complicated software
                    required.
                  </p>

                </div>

              </div>

            </section>

<div className="ad-side-container">
  <Ad160x300 />
</div>

          </main>

          {/* =========================
              FOOTER
          ========================= */}

          <footer className="pixora-footer">

            <div className="footer-top">

              {/* BRAND */}

              <div className="footer-brand">

                <div className="footer-logo">

                  <span>✦</span>

                  <span>
                    Pixora
                  </span>

                </div>

                <p>
                  Simple online tools for images, PDFs,
                  printing and everyday documents.
                </p>

              </div>

              {/* FOOTER NAVIGATION */}

              <nav className="footer-navigation">

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  Tools
                </a>

                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("categories");
                  }}
                >
                  Categories
                </a>

                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("about");
                  }}
                >
                  About
                </a>

                <a
                  href="mailto:contact@pixora-everydaytools.com"
                >
                  Contact
                </a>

              </nav>

            </div>

            {/* DIVIDER */}

            <div className="footer-divider"></div>

            {/* BOTTOM */}

            <div className="footer-bottom">

              <p>
                © 2026 Pixora. All rights reserved.
              </p>

              <div className="footer-bottom-links"></div>

            </div>

          </footer>

        </>
      )}

      <SpeedInsights />
    </div>
  );
}

/* =========================
   TOOL CARD
========================= */

function ToolCard({ tool, onOpen }) {
  return (
    <button
      className="tool-card"
      onClick={() => onOpen(tool)}
      aria-label={`Open ${tool.name}`}
    >

      <div className="tool-icon">
        {tool.icon}
      </div>

      <h3>
        {tool.name}
      </h3>

      <p>
        {tool.description}
      </p>

      <span className="tool-category">
        {tool.category}
      </span>

    </button>
  );
}

export default App;