
import { useEffect, useRef, useState } from "react";
import "./ThemeLamp.css";

export default function ThemeLamp() {
  const [theme, setTheme] = useState(
    localStorage.getItem("ev-theme") || "normal"
  );

  const [dragging, setDragging] = useState(false);
  const [cordHeight, setCordHeight] = useState(110);

  const isDragging = useRef(false);
  const startY = useRef(0);
  const currentY = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ev-theme", theme);
  }, [theme]);

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    isDragging.current = true;
    startY.current = e.clientY;
    currentY.current = e.clientY;

    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;

    currentY.current = e.clientY;

    const distance = e.clientY - startY.current;

    setCordHeight(
      Math.max(45, Math.min(220, 110 + distance))
    );
  };

  const handlePointerUp = () => {
    if (!isDragging.current) return;

    const distance = Math.abs(
      currentY.current - startY.current
    );

    if (distance > 25) {
      setTheme((previousTheme) => {
        if (previousTheme === "normal") return "dark";
        if (previousTheme === "dark") return "light";
        return "normal";
      });
    }

    isDragging.current = false;
    setCordHeight(110);
    setDragging(false);
  };

  return (
    <div className={`theme-lamp ${dragging ? "is-dragging" : ""}`}>
      <div
        className="lamp-cord"
        style={{ height: `${cordHeight}px` }}
      />

      <button
        type="button"
        className={`lamp-bulb ${theme}`}
        aria-label={`Current theme: ${theme}. Pull to change theme`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <span className="bulb-glow" />
        <span className="bulb-glass">💡</span>
      </button>

      <span className="lamp-hint">
        Pull to change theme
      </span>
    </div>
  );
}
