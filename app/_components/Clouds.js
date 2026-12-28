"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Clouds.module.css";

const CLOUD_COUNT = 4;
const MIN_WIDTH = 80;
const MAX_WIDTH = 260;

const random = (min, max) => min + Math.random() * (max - min);

// Builds one cloud with random size, height, speed and direction.
// Bigger clouds feel "closer": they are brighter, sharper and move faster.
function createCloud(id, startMidway) {
  const width = random(MIN_WIDTH, MAX_WIDTH);
  const depth = (width - MIN_WIDTH) / (MAX_WIDTH - MIN_WIDTH); // 0 = far, 1 = near
  const duration = random(70, 100) - depth * 40; // seconds to cross the screen

  return {
    id,
    width,
    duration,
    top: random(0, 85), // % from the top of the sky area
    direction: Math.random() < 0.5 ? "right" : "left",
    opacity: 0.35 + depth * 0.5,
    blur: (1 - depth) * 1.5,
    tinted: Math.random() < 0.2, // a few clouds pick up the accent colour
    // Initial clouds start part-way across so the sky isn't empty on load;
    // replacements wait a moment before entering from the edge.
    delay: startMidway ? -random(0, duration) : random(0, 8),
    restX: random(0, 90), // resting position when motion is reduced
  };
}

const Clouds = () => {
  const [clouds, setClouds] = useState([]);
  const nextId = useRef(0);

  // Generate clouds on the client only, so server and client HTML match.
  useEffect(() => {
    setClouds(
      Array.from({ length: CLOUD_COUNT }, () => createCloud(nextId.current++, true))
    );
  }, []);

  // When a cloud leaves the screen, replace it with a brand-new random one.
  const replaceCloud = (id) => {
    setClouds((prev) =>
      prev.map((cloud) => (cloud.id === id ? createCloud(nextId.current++, false) : cloud))
    );
  };

  return (
    <div className={styles.sky} aria-hidden="true">
      {clouds.map((cloud) => (
        <svg
          key={cloud.id}
          className={`${styles.cloud} ${
            cloud.direction === "right" ? styles.driftRight : styles.driftLeft
          } ${cloud.tinted ? styles.tinted : ""}`}
          viewBox="0 0 24 16"
          width={cloud.width}
          height={(cloud.width * 16) / 24}
          style={{
            top: `${cloud.top}%`,
            opacity: cloud.opacity,
            filter: `blur(${cloud.blur}px)`,
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
            "--rest-x": `${cloud.restX}%`,
          }}
          onAnimationEnd={() => replaceCloud(cloud.id)}
        >
          <path d="M6.5 16A4.5 4.5 0 0 1 6 7.03A6 6 0 0 1 17.5 5.5A5.25 5.25 0 0 1 18.25 16Z" />
        </svg>
      ))}
    </div>
  );
};

export default Clouds;
