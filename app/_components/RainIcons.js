"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./RainIcons.module.css";
import { RAIN_LAYER_ID } from "./RainLayer";

// Symbols that "rain" down while the user hovers over the children.
const ICONS = [
  { symbol: "<>", color: "var(--color-accent)" },
  { symbol: "</>", color: "var(--color-accent)" },
  { symbol: "#", color: "var(--color-accent-soft)" },
  { symbol: "{ }", color: "var(--color-muted)" },
  { symbol: "[ ]", color: "var(--color-muted)" },
];

const SPAWN_INTERVAL_MS = 200;
const MAX_ICONS = 60;
const FALL_SPEED = 90; // pixels per second

const RainIcons = ({ children }) => {
  const [icons, setIcons] = useState([]);
  const [hovering, setHovering] = useState(false);
  const [layer, setLayer] = useState(null);
  const hoverRef = useRef(null);
  const nextId = useRef(0);

  useEffect(() => {
    setLayer(document.getElementById(RAIN_LAYER_ID));
  }, []);

  useEffect(() => {
    if (!hovering || !layer) return;

    const interval = setInterval(() => {
      const area = hoverRef.current.getBoundingClientRect();
      const sky = layer.getBoundingClientRect();

      // Start just above the headline, at a random point along its width.
      const top = area.top - sky.top - area.height * 0.1;
      const fall = sky.height - top; // distance down to the bottom of the waves

      const icon = {
        id: nextId.current++,
        ...ICONS[Math.floor(Math.random() * ICONS.length)],
        left: area.left - sky.left + Math.random() * area.width,
        top,
        fall,
        duration: fall / FALL_SPEED,
      };
      setIcons((prev) => [...prev, icon].slice(-MAX_ICONS));
    }, SPAWN_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [hovering, layer]);

  const removeIcon = (id) =>
    setIcons((prev) => prev.filter((icon) => icon.id !== id));

  return (
    <div className={styles.container}>
      <div
        ref={hoverRef}
        className={styles.hoverArea}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)} // falling icons finish their drop
      >
        {children}
      </div>
      {layer &&
        createPortal(
          icons.map(({ id, symbol, color, left, top, fall, duration }) => (
            <span
              key={id}
              aria-hidden="true"
              className={styles.svgWrapper}
              style={{
                left,
                top,
                color,
                animationDuration: `${duration}s`,
                "--fall": `${fall}px`,
              }}
              onAnimationEnd={() => removeIcon(id)}
            >
              {symbol}
            </span>
          )),
          layer
        )}
    </div>
  );
};

export default RainIcons;
