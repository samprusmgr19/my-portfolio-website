import styles from "./WavyLine.module.css";

// The wave keyframes in WavyLine.module.css are drawn for a 1800x400 viewBox.
const WIDTH = 1800;
const HEIGHT = 400;

const WavyLine = ({ children }) => {
  return (
    <div className={styles.container}>
      <svg
        width="100%"
        height={HEIGHT}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svg}
        aria-hidden="true"
      >
        <path
          d={`M0,${HEIGHT / 2} L${WIDTH},${HEIGHT / 2}`}
          fill="none"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className={styles.overlay}>{children}</div>
    </div>
  );
};

export default WavyLine;
