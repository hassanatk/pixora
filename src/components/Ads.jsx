import { useEffect, useRef } from "react";

/* =========================
   HELPER
========================= */

function loadIframeAd(container, { key, width, height }) {
  if (!container) return;

  container.innerHTML = "";

  const iframe = document.createElement("iframe");

  iframe.width = width;
  iframe.height = height;
  iframe.style.border = "0";
  iframe.style.display = "block";
  iframe.style.margin = "0 auto";
  iframe.setAttribute("scrolling", "no");
  iframe.setAttribute("frameBorder", "0");

  container.appendChild(iframe);

  const doc = iframe.contentWindow.document;

  doc.open();

  doc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }

          body {
            display: flex;
            justify-content: center;
            align-items: center;
          }
        </style>
      </head>

      <body>

        <script>
          var atOptions = {
            key: "${key}",
            format: "iframe",
            height: ${height},
            width: ${width},
            params: {}
          };
        <\/script>

        <script src="https://www.highperformanceformat.com/${key}/invoke.js"><\/script>

      </body>
    </html>
  `);

  doc.close();
}


/* =========================
   300x250
========================= */

export function Ad300x250() {
  const adRef = useRef(null);

  useEffect(() => {
    loadIframeAd(adRef.current, {
      key: "6ae5b06ed6224a67b7dbd49517457491",
      width: 300,
      height: 250,
    });

    return () => {
      if (adRef.current) {
        adRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={adRef}
      style={{
        width: "300px",
        height: "250px",
        margin: "30px auto",
      }}
    />
  );
}


/* =========================
   728x90
========================= */

export function Ad728x90() {
  const adRef = useRef(null);

  useEffect(() => {
    loadIframeAd(adRef.current, {
      key: "333e5b7d3f53d50303567aeb325108f1",
      width: 728,
      height: 90,
    });

    return () => {
      if (adRef.current) {
        adRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={adRef}
      style={{
        width: "100%",
        maxWidth: "728px",
        height: "90px",
        margin: "30px auto",
        overflow: "hidden",
      }}
    />
  );
}


/* =========================
   160x300
========================= */

export function Ad160x300() {
  const adRef = useRef(null);

  useEffect(() => {
    loadIframeAd(adRef.current, {
      key: "81791f4467b93df4a269019f3d271d3d",
      width: 160,
      height: 300,
    });

    return () => {
      if (adRef.current) {
        adRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={adRef}
      style={{
        width: "160px",
        height: "300px",
        margin: "30px auto",
      }}
    />
  );
}


/* =========================
   NATIVE BANNER
========================= */

export function NativeBanner() {
  const adRef = useRef(null);

  useEffect(() => {
    if (!adRef.current) return;

    adRef.current.innerHTML = "";

    const script = document.createElement("script");

    script.async = true;
    script.setAttribute("data-cfasync", "false");

    script.src =
      "https://pl30852089.effectivecpmnetwork.com/be10b816f7f145aff23523a967941371/invoke.js";

    const container = document.createElement("div");

    container.id =
      "container-be10b816f7f145aff23523a967941371";

    adRef.current.appendChild(script);
    adRef.current.appendChild(container);

    return () => {
      if (adRef.current) {
        adRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={adRef}
      style={{
        width: "100%",
        margin: "30px auto",
      }}
    />
  );
}

/* =========================
   SOCIAL BAR
========================= */

// export function SocialBar() {
//   useEffect(() => {
//     const script = document.createElement("script");

//     script.src =
//       "https://pl30852090.effectivecpmnetwork.com/2b/83/a9/2b83a9fb162ce07223f8964006cb2ab6.js";

//     document.body.appendChild(script);

//     return () => {
//       script.remove();
//     };
//   }, []);

//   return null;
// }
