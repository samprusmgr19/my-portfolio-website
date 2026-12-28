// The Samprus "pixel S" logo mark, drawn as a 5 x 7 grid of rounded squares.
// Colours come from the theme in app/globals.css.

// [column, row] of each filled pixel; the top-right one is the highlight.
const PIXELS = [
  [1, 0], [2, 0], [3, 0],
  [0, 1], [0, 2],
  [1, 3], [2, 3], [3, 3],
  [4, 4], [4, 5],
  [0, 6], [1, 6], [2, 6], [3, 6],
];
const HIGHLIGHT = [4, 0];

const CELL = 14; // pixel size (12) + gap (2), in the 120 x 120 viewBox
const toRect = ([col, row]) => ({ x: 25 + col * CELL, y: 11 + row * CELL });

const PixelLogo = ({ size = 36, className = "" }) => {
  const highlight = toRect(HIGHLIGHT);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
    >
      {PIXELS.map((pixel) => {
        const { x, y } = toRect(pixel);
        return (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="12"
            height="12"
            rx="2"
            style={{ fill: "var(--color-accent)" }}
          />
        );
      })}
      <rect
        x={highlight.x}
        y={highlight.y}
        width="12"
        height="12"
        rx="2"
        style={{ fill: "var(--color-accent-soft)" }}
      />
    </svg>
  );
};

export default PixelLogo;
