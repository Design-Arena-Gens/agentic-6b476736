"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function Home() {
  const [name, setName] = useState("Ouabas Hakima");
  const [color, setColor] = useState("#0b0b0b");
  const [fontSize, setFontSize] = useState(160);
  const canvasRef = useRef(null);

  const fileName = useMemo(() => {
    const normalized = name.trim().toLowerCase().replace(/\s+/g, "-");
    return `signature-${normalized || "personnalisee"}.png`;
  }, [name]);

  useEffect(() => {
    let isMounted = true;

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      const deviceScale = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);

      // Create a temporary canvas to measure text precisely
      const measureCanvas = document.createElement("canvas");
      const measureCtx = measureCanvas.getContext("2d");
      const fontFamily = getComputedStyle(document.body).fontFamily || "\"Great Vibes\", cursive";
      const font = `${fontSize}px ${fontFamily}`;
      measureCtx.font = font;
      const metrics = measureCtx.measureText(name);
      const textWidth = Math.ceil(metrics.width);
      const ascent = Math.ceil(metrics.actualBoundingBoxAscent || fontSize * 0.8);
      const descent = Math.ceil(metrics.actualBoundingBoxDescent || fontSize * 0.2);
      const textHeight = ascent + descent;

      const padding = Math.ceil(fontSize * 0.4);
      const width = textWidth + padding * 2;
      const height = textHeight + padding * 2;

      // Set canvas size with scaling for crisp export
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.width = Math.ceil(width * deviceScale);
      canvas.height = Math.ceil(height * deviceScale);

      context.scale(deviceScale, deviceScale);

      // Clear and draw
      context.clearRect(0, 0, width, height);
      context.textBaseline = "alphabetic";
      context.textAlign = "left";
      context.fillStyle = color;
      context.font = font;

      // Slight shadow to increase legibility on transparent bg
      context.shadowColor = "rgba(0,0,0,0.10)";
      context.shadowBlur = Math.max(0, Math.round(fontSize * 0.03));

      const x = padding;
      const y = padding + ascent;
      context.fillText(name, x, y);

      // reset scale so subsequent draws don't compound
      context.setTransform(1, 0, 0, 1, 0, 0);
    };

    // Ensure web font is ready before drawing
    if (document && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isMounted) draw();
      });
    } else {
      draw();
    }

    const handleResize = () => {
      draw();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
    };
  }, [name, color, fontSize]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <main className="container">
      <section className="panel">
        <h1 className="title">Signature ?lectronique</h1>
        <p className="subtitle">Nom: <strong>Ouabas Hakima</strong></p>

        <div className="controls">
          <label className="control">
            <span>Texte</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Entrez un nom"
            />
          </label>
          <label className="control">
            <span>Couleur</span>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              aria-label="Couleur de la signature"
            />
          </label>
          <label className="control">
            <span>Taille</span>
            <input
              type="range"
              min={80}
              max={260}
              step={2}
              value={fontSize}
              onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
            />
          </label>
        </div>

        <div className="preview-card">
          <canvas ref={canvasRef} className="signature-canvas" aria-label="Aper?u de la signature" />
        </div>

        <div className="actions">
          <button className="primary" onClick={downloadPng}>T?l?charger en PNG</button>
        </div>

        <p className="hint">
          Astuce: le PNG export? est en haute d?finition avec fond transparent.
        </p>
      </section>
    </main>
  );
}
