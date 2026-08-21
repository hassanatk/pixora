// import { useState } from "react";
// import "./App.css";

// import ImageCompress from "./components/ImageCompress";
// import ImageResize from "./components/ImageResize";
// import ImageCrop from "./components/ImageCrop";
// import JpgToPng from "./components/JpgToPng";
// import PngToJpg from "./components/PngToJpg";
// import ImageToPDF from "./components/ImageToPDF";
// import MergePDF from "./components/MergePDF";
// import SplitPDF from "./components/SplitPDF";
// import CompressPDF from "./components/CompressPDF";
// import PDFToImages from "./components/PDFToImages";
// import PrintSizeCalculator from "./components/PrintSizeCalculator";
// import A4Preparation from "./components/A4Preparation";
// import PassportPhotoMaker from "./components/PassportPhotoMaker";

// import {
//   Ad300x250,
//   Ad728x90,
//   Ad160x300,
//   NativeBanner,
//   // SocialBar,
// } from "./components/Ads";

// /* =========================
//    TOOLS
// ========================= */

// const tools = [
//   {
//     name: "Image Compressor",
//     description: "Reduce image file size while keeping good quality.",
//     category: "image",
//     icon: "🗜️",
//     id: "compressor",
//   },
//   {
//     name: "Image Resizer",
//     description: "Resize images to the exact dimensions you need.",
//     category: "image",
//     icon: "↔️",
//     id: "resizer",
//   },
//   {
//     name: "Image Crop",
//     description: "Crop images to the size you need.",
//     category: "image",
//     icon: "✂️",
//     id: "crop",
//   },
//   {
//     name: "JPG to PNG",
//     description: "Convert JPG images to PNG format.",
//     category: "image",
//     icon: "🖼️",
//     id: "jpg-to-png",
//   },
//   {
//     name: "PNG to JPG",
//     description: "Convert PNG images to JPG format.",
//     category: "image",
//     icon: "🖼️",
//     id: "png-to-jpg",
//   },
//   {
//     name: "Image to PDF",
//     description: "Create a PDF from one or more images.",
//     category: "image",
//     icon: "📄",
//     id: "image-to-pdf",
//   },
//   {
//     name: "Merge PDF",
//     description: "Combine multiple PDF files into one document.",
//     category: "pdf",
//     icon: "📑",
//     id: "merge-pdf",
//   },
//   {
//     name: "Split PDF",
//     description: "Extract selected pages from a PDF.",
//     category: "pdf",
//     icon: "✂️",
//     id: "split-pdf",
//   },
//   {
//     name: "Compress PDF",
//     description: "Reduce PDF file size where practical.",
//     category: "pdf",
//     icon: "🗜️",
//     id: "compress-pdf",
//   },
//   {
//     name: "PDF to Images",
//     description: "Convert PDF pages into images.",
//     category: "pdf",
//     icon: "🖼️",
//     id: "pdf-to-images",
//   },
//   {
//     name: "Print Size Calculator",
//     description: "Calculate print dimensions using DPI.",
//     category: "utility",
//     icon: "📐",
//     id: "print-size",
//   },
//   {
//     name: "A4 Preparation",
//     description: "Prepare images for A4 printing.",
//     category: "utility",
//     icon: "🖨️",
//     id: "a4",
//   },
//   {
//     name: "Passport Photo Maker",
//     description: "Prepare passport and ID photos for printing.",
//     category: "utility",
//     icon: "🪪",
//     id: "passport",
//   },
// ];

// /* =========================
//    CATEGORIES
// ========================= */

// const categories = [
//   ["all", "✦ All Tools"],
//   ["image", "🖼️ Image"],
//   ["pdf", "📄 PDF"],
//   ["utility", "🧰 Utility"],
// ];

// /* =========================
//    APP
// ========================= */

// function App() {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("all");
//   const [activeTool, setActiveTool] = useState(null);
//   const [mobileMenu, setMobileMenu] = useState(false);

//   /* =========================
//      FILTER TOOLS
//   ========================= */

//   const filteredTools = tools.filter((tool) => {
//     const searchText = search.toLowerCase().trim();

//     const matchesSearch =
//       tool.name.toLowerCase().includes(searchText) ||
//       tool.description.toLowerCase().includes(searchText);

//     const matchesCategory =
//       category === "all" || tool.category === category;

//     return matchesSearch && matchesCategory;
//   });

//   /* =========================
//      OPEN TOOL
//   ========================= */

//   const openTool = (tool) => {
//     setActiveTool(tool.id);
//     setMobileMenu(false);

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   /* =========================
//      CLOSE TOOL
//   ========================= */

//   const closeTool = () => {
//     setActiveTool(null);
//     setMobileMenu(false);

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   /* =========================
//      NAVIGATION
//   ========================= */

//   const goToHomeSection = (section) => {
//     setActiveTool(null);
//     setMobileMenu(false);

//     setTimeout(() => {
//       const element = document.getElementById(section);

//       if (element) {
//         element.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//       }
//     }, 50);
//   };

//   /* =========================
//      ACTIVE TOOL
//   ========================= */

//   const renderActiveTool = () => {
//     switch (activeTool) {
//       case "compressor":
//         return <ImageCompress />;

//       case "resizer":
//         return <ImageResize />;

//       case "crop":
//         return <ImageCrop />;

//       case "jpg-to-png":
//         return <JpgToPng />;

//       case "png-to-jpg":
//         return <PngToJpg />;

//       case "image-to-pdf":
//         return <ImageToPDF />;

//       case "merge-pdf":
//         return <MergePDF />;

//       case "split-pdf":
//         return <SplitPDF />;

//       case "compress-pdf":
//         return <CompressPDF />;

//       case "pdf-to-images":
//         return <PDFToImages />;

//       case "print-size":
//         return <PrintSizeCalculator />;

//       case "a4":
//         return <A4Preparation />;

//       case "passport":
//         return <PassportPhotoMaker />;

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="app">

//       {/* <SocialBar /> */}

//       {/* =========================
//           NAVBAR
//       ========================= */}

//       <header className="pixora-navbar">

//         {/* BRAND */}

//         <button
//           className="pixora-brand"
//           onClick={closeTool}
//           aria-label="Go to Pixora home"
//         >
//           <span className="brand-star">✦</span>

//           <span className="brand-name">
//             Pixora
//           </span>
//         </button>

//         {/* DESKTOP NAVIGATION */}

//         <nav className="pixora-nav">

//           <button
//             className="nav-link"
//             onClick={() => goToHomeSection("tools")}
//           >
//             Tools
//           </button>

//           <button
//             className="nav-link"
//             onClick={() => goToHomeSection("categories")}
//           >
//             Categories
//           </button>

//           <button
//             className="nav-link"
//             onClick={() => goToHomeSection("about")}
//           >
//             About
//           </button>

//         </nav>

//         {/* RIGHT SIDE */}

//         <div className="navbar-actions">

//           <button
//             className="explore-button"
//             onClick={() => goToHomeSection("tools")}
//           >
//             Explore Tools
//             <span>→</span>
//           </button>

//           {/* MOBILE MENU */}

//           <button
//             className={`mobile-menu-button ${
//               mobileMenu ? "open" : ""
//             }`}
//             onClick={() => setMobileMenu(!mobileMenu)}
//             aria-label="Toggle navigation menu"
//             aria-expanded={mobileMenu}
//           >
//             <span></span>
//             <span></span>
//             <span></span>
//           </button>

//         </div>

//         {/* MOBILE NAVIGATION */}

//         {mobileMenu && (
//           <div className="mobile-nav">

//             <button
//               onClick={() => goToHomeSection("tools")}
//             >
//               Tools
//               <span>→</span>
//             </button>

//             <button
//               onClick={() => goToHomeSection("categories")}
//             >
//               Categories
//               <span>→</span>
//             </button>

//             <button
//               onClick={() => goToHomeSection("about")}
//             >
//               About
//               <span>→</span>
//             </button>

//           </div>
//         )}

//       </header>

//       {/* =========================
//           TOOL PAGE / HOME PAGE
//       ========================= */}

//       {activeTool ? (

//         <main>

//           <section className="tool-page">

//             <button
//               className="action-btn"
//               onClick={closeTool}
//               style={{ marginBottom: "25px" }}
//             >
//               ← Back to Pixora
//             </button>

//             {renderActiveTool()}

//           </section>

//         </main>

//       ) : (

//         /* =========================
//            HOME PAGE
//         ========================= */

//         <>

//           <main>

//             {/* =========================
//                 HERO
//             ========================= */}

//             <section className="hero">

//               <div className="hero-badge">
//                 ✨ Simple tools. Zero hassle.
//               </div>

//               <h1>
//                 Everyday tools,
//                 <br />
//                 <span>made simple.</span>
//               </h1>

//               <p>
//                 Resize images, compress files, work with PDFs,
//                 prepare photos for printing and more — all in one
//                 simple place.
//               </p>
// <div
//   className="search-box"
//   id="search"
// >

//   <span>⌕</span>

//   <input
//     type="text"
//     value={search}
//     onChange={(e) => setSearch(e.target.value)}
//     placeholder="Search for a tool..."
//     aria-label="Search tools"
//   />

// </div>

//             </section>

//             {/* TOP AD */}

//             <div className="ad-top">
//               <Ad728x90 />
//             </div>

//             {/* =========================
//                 CATEGORIES
//             ========================= */}

//             <section
//               className="categories-section"
//               id="categories"
//             >

//               <div className="section-heading">

//                 <div>

//                   <p className="eyebrow">
//                     EXPLORE
//                   </p>

//                   <h2>
//                     Find the right tool
//                   </h2>

//                 </div>

//               </div>

//               <div className="category-buttons">

//                 {categories.map(([value, label]) => (
//                   <button
//                     key={value}
//                     className={`category ${
//                       category === value ? "active" : ""
//                     }`}
//                     onClick={() => setCategory(value)}
//                   >
//                     {label}
//                   </button>
//                 ))}

//               </div>

//             </section>

//             {/* MIDDLE AD */}

//             <div className="ad-middle">
//               <Ad300x250 />
//             </div>

//             {/* =========================
//                 TOOLS
//             ========================= */}

//             <section
//               className="tools-section"
//               id="tools"
//             >

//               <div className="tools-header">

//                 <div>

//                   <p className="eyebrow">
//                     {filteredTools.length} TOOLS
//                   </p>

//                   <h2>
//                     Everything you need
//                   </h2>

//                 </div>

//                 <span>
//                   {filteredTools.length}{" "}
//                   {filteredTools.length === 1
//                     ? "tool"
//                     : "tools"}
//                 </span>

//               </div>

//               <div className="tools-grid">

//                 {filteredTools.map((tool) => (
//                   <ToolCard
//                     key={tool.id}
//                     tool={tool}
//                     onOpen={openTool}
//                   />
//                 ))}

//               </div>

//               {/* NO RESULTS */}

//               {filteredTools.length === 0 && (
//                 <div className="no-results">

//                   <div>🔎</div>

//                   <h3>
//                     No tools found
//                   </h3>

//                   <p>
//                     Try another search term or choose a
//                     different category.
//                   </p>

//                 </div>
//               )}

//             </section>

//             {/* NATIVE AD */}

//             <div className="ad-native">
//               <NativeBanner />
//             </div>

//             {/* =========================
//                 ABOUT PIXORA
//             ========================= */}

//            {/* =========================
//     ABOUT PIXORA
// ========================= */}

// <section className="about" id="about">

//   <div className="about-card">

//     {/* TOP CONTENT */}
//     <div className="about-main">

//       {/* LEFT ICON */}
//       <div className="about-icon">
//         ✦
//       </div>

//       {/* TEXT */}
//       <div className="about-content">

//         <p className="eyebrow">
//           ABOUT PIXORA
//         </p>

//         <h2>
//           Useful tools without
//           <br />
//           the complicated stuff.
//         </h2>

//         <p className="about-description">
//           Pixora brings simple tools for images, PDFs,
//           conversions, and printing into one place — so
//           you can get everyday tasks done without
//           installing complicated software.
//         </p>

//       </div>

//       {/* RIGHT ILLUSTRATION */}
//       <div className="about-illustration">

//         <div className="floating-image">
//           🖼️
//         </div>

//         <div className="floating-pdf">
//           📄
//         </div>

//         <div className="floating-gear">
//           ⚙️
//         </div>

//         <div className="about-laptop">

//           <div className="laptop-header">
//             <span>✦</span>
//             <strong>Pixora</strong>
//           </div>

//           <div className="laptop-tools">

//             <div>🖼️</div>
//             <div>📕</div>
//             <div>📄</div>
//             <div>✂️</div>

//             <div>↔️</div>
//             <div>📥</div>
//             <div>🧮</div>
//             <div>🖨️</div>

//           </div>

//         </div>

//         <div className="laptop-base"></div>

//       </div>

//     </div>


//     {/* DIVIDER */}
//     <div className="about-divider"></div>


//     {/* FEATURES */}
//     <div className="about-features">

//       {/* FEATURE 1 */}
//       <div className="about-feature">

//         <div className="feature-icon">
//           ⚡
//         </div>

//         <div>
//           <h3>
//             Fast & Simple
//           </h3>

//           <p>
//             Get things done in
//             <br />
//             a few clicks.
//           </p>
//         </div>

//       </div>


//       {/* FEATURE 2 */}
//       <div className="about-feature">

//         <div className="feature-icon">
//           🛡️
//         </div>

//         <div>
//           <h3>
//             Privacy Focused
//           </h3>

//           <p>
//             Your files stay on your
//             <br />
//             device whenever possible.
//           </p>
//         </div>

//       </div>


//       {/* FEATURE 3 */}
//       <div className="about-feature">

//         <div className="feature-icon">
//           🎁
//         </div>

//         <div>
//           <h3>
//             Free to Use
//           </h3>

//           <p>
//             No complicated setup
//             <br />
//             or registration.
//           </p>
//         </div>

//       </div>

//     </div>

//   </div>

// </section>

//             {/* SIDE AD */}

//             <div className="ad-side-container">
//               <Ad160x300 />
//             </div>

//           </main>

//           {/* =========================
//               FOOTER
//           ========================= */}

//           <footer className="pixora-footer">

//             {/* ================= FOOTER MAIN ================= */}

//             <div className="footer-main">

//               {/* BRAND */}

//               <div className="footer-brand">

//                 <div className="footer-logo">

//                   <span className="footer-logo-star">
//                     ✦
//                   </span>

//                   <span>
//                     Pixora
//                   </span>

//                 </div>

//                 <p>
//                   Simple online tools for images, PDFs, printing
//                   and everyday documents.
//                 </p>

                
//               </div>


//               {/* ================= TOOLS ================= */}

//               <div className="footer-column">

//                 <h3>
//                   Tools
//                 </h3>

//                 <div className="footer-heading-line"></div>

//                 <a
//                   href="#tools"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("tools");
//                   }}
//                 >
//                   ▧ &nbsp; Image Tools
//                 </a>

//                 <a
//                   href="#tools"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("tools");
//                   }}
//                 >
//                   ◫ &nbsp; PDF Tools
//                 </a>

//                 <a
//                   href="#tools"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("tools");
//                   }}
//                 >
//                   ⛓ &nbsp; Converters
//                 </a>

//                 <a
//                   href="#tools"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("tools");
//                   }}
//                 >
//                   ▣ &nbsp; Calculators
//                 </a>

//                 <a
//                   href="#tools"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("tools");
//                   }}
//                 >
//                   ▤ &nbsp; Print Tools
//                 </a>

//                 <a
//                   href="#tools"
//                   className="footer-purple-link"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("tools");
//                   }}
//                 >
//                   ▣ &nbsp; View All Tools →
//                 </a>

//               </div>


//               {/* ================= CATEGORIES ================= */}

//               <div className="footer-column">

//                 <h3>
//                   Categories
//                 </h3>

//                 <div className="footer-heading-line"></div>

//                 <a
//                   href="#categories"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("categories");
//                   }}
//                 >
//                   Image
//                 </a>

//                 <a
//                   href="#categories"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("categories");
//                   }}
//                 >
//                   PDF
//                 </a>

//                 <a
//                   href="#categories"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("categories");
//                   }}
//                 >
//                   Converter
//                 </a>

//                 <a
//                   href="#categories"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("categories");
//                   }}
//                 >
//                   Utility
//                 </a>

//                 <a
//                   href="#categories"
//                   className="footer-purple-link"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("categories");
//                   }}
//                 >
//                   All Categories →
//                 </a>

//               </div>


//               {/* ================= QUICK LINKS ================= */}

//               <div className="footer-column">

//                 <h3>
//                   Quick Links
//                 </h3>

//                 <div className="footer-heading-line"></div>

//                 <a
//                   href="#about"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     goToHomeSection("about");
//                   }}
//                 >
//                   About Us
//                 </a>

//                <a
//   href="#search"
//   onClick={(e) => {
//     e.preventDefault();
//     goToHomeSection("search");
//   }}
// >
//   Search Tools
// </a>

//  <a
//   href="#tools"
//   onClick={(e) => {
//     e.preventDefault();
//     goToHomeSection("tools");
//   }}
// >
//   Everything you need
// </a>
//                 <a
//                   href="mailto:contact@pixora-everydaytools.com"
//                 >
//                   Contact Us
//                 </a>

               

//               </div>


//               {/* ================= NEWSLETTER ================= */}

//               <div className="footer-newsletter">

//                 <h3>
//                   Stay Updated
//                 </h3>

//                 <p>
//                   Get useful tools, tips and updates
//                   directly in your inbox.
//                 </p>

//                 <form
//                   className="newsletter-form"
//                   onSubmit={(e) => e.preventDefault()}
//                 >

//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     aria-label="Email address"
//                   />

//                   <button type="submit">
//                     ➤
//                   </button>

//                 </form>

//                 <span className="newsletter-note">
//                   We respect your privacy.
//                 </span>

//               </div>

//             </div>


//             {/* ================= DIVIDER ================= */}

//             <div className="footer-divider"></div>


//             {/* ================= COPYRIGHT ================= */}

//             <div className="footer-copyright">

//               <p>
//                 © 2026 Pixora. All rights reserved.
//               </p>

//             </div>


//             {/* ================= BENEFITS BAR ================= */}

//             <div className="footer-benefits">

//               <div className="footer-benefit">

//                 <div className="benefit-icon">
//                   🎁
//                 </div>

//                 <div>
//                   <strong>
//                     100% Free
//                   </strong>

//                   <span>
//                     All tools are free to use
//                   </span>
//                 </div>

//               </div>


//               <div className="footer-benefit">

//                 <div className="benefit-icon">
//                   🔒
//                 </div>

//                 <div>
//                   <strong>
//                     Secure & Private
//                   </strong>

//                   <span>
//                     Your files stay on your device
//                   </span>
//                 </div>

//               </div>


//               <div className="footer-benefit">

//                 <div className="benefit-icon">
//                   ♙
//                 </div>

//                 <div>
//                   <strong>
//                     No Sign Up
//                   </strong>

//                   <span>
//                     No registration required
//                   </span>
//                 </div>

//               </div>


//               <div className="footer-benefit">

//                 <div className="benefit-icon">
//                   📡
//                 </div>

//                 <div>
//                   <strong>
//                     Works Offline
//                   </strong>

//                   <span>
//                     Many tools work without internet
//                   </span>
//                 </div>

//               </div>

//             </div>

//           </footer>

//         </>

//       )}

//     </div>
//   );
// }


// /* =========================
//    TOOL CARD
// ========================= */

// function ToolCard({ tool, onOpen }) {
//   return (
//     <button
//       className="tool-card"
//       onClick={() => onOpen(tool)}
//       aria-label={`Open ${tool.name}`}
//     >

//       <div className="tool-icon">
//         {tool.icon}
//       </div>

//       <h3>
//         {tool.name}
//       </h3>

//       <p>
//         {tool.description}
//       </p>

//       <span className="tool-category">
//         {tool.category}
//       </span>

//     </button>
//   );
// }

// export default App;






import { useState } from "react";
import emailjs from "@emailjs/browser";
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
  // SocialBar,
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
     NEWSLETTER STATE
  ========================= */

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  /* =========================
     NEWSLETTER SUBSCRIBE
  ========================= */

  const handleSubscribe = async (e) => {
  e.preventDefault();

  if (!email.trim()) {
    setMessage("Please enter your email.");
    return;
  }

  try {
    await emailjs.send(
      "service_mpcewrg",
      "template_2zm93hb",
      {
        subscriber_email: email,
        email: email,
      },
      "kLrC341yNYJB9nEcX"
    );

    setMessage("Thanks! You're subscribed.");
    setEmail("");
  } catch (error) {
    console.error("EmailJS Error:", error);
    setMessage("Something went wrong. Please try again.");
  }
};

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

      {/* <SocialBar /> */}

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

              <div
                className="search-box"
                id="search"
              >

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

            {/* TOP AD */}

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

            {/* MIDDLE AD */}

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

            {/* NATIVE AD */}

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

                <div className="about-main">

                  <div className="about-icon">
                    ✦
                  </div>

                  <div className="about-content">

                    <p className="eyebrow">
                      ABOUT PIXORA
                    </p>

                    <h2>
                      Useful tools without
                      <br />
                      the complicated stuff.
                    </h2>

                    <p className="about-description">
                      Pixora brings simple tools for images, PDFs,
                      conversions, and printing into one place — so
                      you can get everyday tasks done without
                      installing complicated software.
                    </p>

                  </div>

                  <div className="about-illustration">

                    <div className="floating-image">
                      🖼️
                    </div>

                    <div className="floating-pdf">
                      📄
                    </div>

                    <div className="floating-gear">
                      ⚙️
                    </div>

                    <div className="about-laptop">

                      <div className="laptop-header">
                        <span>✦</span>
                        <strong>Pixora</strong>
                      </div>

                      <div className="laptop-tools">

                        <div>🖼️</div>
                        <div>📕</div>
                        <div>📄</div>
                        <div>✂️</div>

                        <div>↔️</div>
                        <div>📥</div>
                        <div>🧮</div>
                        <div>🖨️</div>

                      </div>

                    </div>

                    <div className="laptop-base"></div>

                  </div>

                </div>

                <div className="about-divider"></div>

                <div className="about-features">

                  <div className="about-feature">

                    <div className="feature-icon">
                      ⚡
                    </div>

                    <div>
                      <h3>
                        Fast & Simple
                      </h3>

                      <p>
                        Get things done in
                        <br />
                        a few clicks.
                      </p>
                    </div>

                  </div>

                  <div className="about-feature">

                    <div className="feature-icon">
                      🛡️
                    </div>

                    <div>
                      <h3>
                        Privacy Focused
                      </h3>

                      <p>
                        Your files stay on your
                        <br />
                        device whenever possible.
                      </p>
                    </div>

                  </div>

                  <div className="about-feature">

                    <div className="feature-icon">
                      🎁
                    </div>

                    <div>
                      <h3>
                        Free to Use
                      </h3>

                      <p>
                        No complicated setup
                        <br />
                        or registration.
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </section>

            {/* SIDE AD */}

            <div className="ad-side-container">
              <Ad160x300 />
            </div>

          </main>

          {/* =========================
              FOOTER
          ========================= */}

          <footer className="pixora-footer">

            {/* FOOTER MAIN */}

            <div className="footer-main">

              {/* BRAND */}

              <div className="footer-brand">

                <div className="footer-logo">

                  <span className="footer-logo-star">
                    ✦
                  </span>

                  <span>
                    Pixora
                  </span>

                </div>

                <p>
                  Simple online tools for images, PDFs, printing
                  and everyday documents.
                </p>

              </div>

              {/* TOOLS */}

              <div className="footer-column">

                <h3>
                  Tools
                </h3>

                <div className="footer-heading-line"></div>

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  ▧ &nbsp; Image Tools
                </a>

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  ◫ &nbsp; PDF Tools
                </a>

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  ⛓ &nbsp; Converters
                </a>

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  ▣ &nbsp; Calculators
                </a>

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  ▤ &nbsp; Print Tools
                </a>

                <a
                  href="#tools"
                  className="footer-purple-link"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  ▣ &nbsp; View All Tools →
                </a>

              </div>

              {/* CATEGORIES */}

              <div className="footer-column">

                <h3>
                  Categories
                </h3>

                <div className="footer-heading-line"></div>

                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("categories");
                  }}
                >
                  Image
                </a>

                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("categories");
                  }}
                >
                  PDF
                </a>

                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("categories");
                  }}
                >
                  Converter
                </a>

                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("categories");
                  }}
                >
                  Utility
                </a>

                <a
                  href="#categories"
                  className="footer-purple-link"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("categories");
                  }}
                >
                  All Categories →
                </a>

              </div>

              {/* QUICK LINKS */}

              <div className="footer-column">

                <h3>
                  Quick Links
                </h3>

                <div className="footer-heading-line"></div>

                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("about");
                  }}
                >
                  About Us
                </a>

                <a
                  href="#search"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("search");
                  }}
                >
                  Search Tools
                </a>

                <a
                  href="#tools"
                  onClick={(e) => {
                    e.preventDefault();
                    goToHomeSection("tools");
                  }}
                >
                  Everything you need
                </a>

                <a
                  href="mailto:contact@pixora-everydaytools.com"
                >
                  Contact Us
                </a>

              </div>

              {/* NEWSLETTER */}

              <div className="footer-newsletter">

                <h3>
                  Stay Updated
                </h3>

                <p>
                  Get useful tools, tips and updates
                  directly in your inbox.
                </p>

                <form
                  className="newsletter-form"
                  onSubmit={handleSubscribe}
                >

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    aria-label="Email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setMessage("");
                    }}
                    required
                  />

                  <button
                    type="submit"
                    aria-label="Subscribe"
                  >
                    ➤
                  </button>

                </form>

                <span className="newsletter-note">
                  {message || "We respect your privacy."}
                </span>

              </div>

            </div>

            {/* DIVIDER */}

            <div className="footer-divider"></div>

            {/* COPYRIGHT */}

            <div className="footer-copyright">

              <p>
                © 2026 Pixora. All rights reserved.
              </p>

            </div>

            {/* BENEFITS BAR */}

            <div className="footer-benefits">

              <div className="footer-benefit">

                <div className="benefit-icon">
                  🎁
                </div>

                <div>
                  <strong>
                    100% Free
                  </strong>

                  <span>
                    All tools are free to use
                  </span>
                </div>

              </div>

              <div className="footer-benefit">

                <div className="benefit-icon">
                  🔒
                </div>

                <div>
                  <strong>
                    Secure & Private
                  </strong>

                  <span>
                    Your files stay on your device
                  </span>
                </div>

              </div>

              <div className="footer-benefit">

                <div className="benefit-icon">
                  ♙
                </div>

                <div>
                  <strong>
                    No Sign Up
                  </strong>

                  <span>
                    No registration required
                  </span>
                </div>

              </div>

              <div className="footer-benefit">

                <div className="benefit-icon">
                  📡
                </div>

                <div>
                  <strong>
                    Works Offline
                  </strong>

                  <span>
                    Many tools work without internet
                  </span>
                </div>

              </div>

            </div>

          </footer>

        </>

      )}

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