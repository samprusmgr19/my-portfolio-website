import styles from "./RainIcons.module.css";

// RainIcons draws its falling characters into the element with this id.
export const RAIN_LAYER_ID = "rain-layer";

// Empty full-width layer that stretches from the hero down into the waves.
export default function RainLayer() {
  return <div id={RAIN_LAYER_ID} className={styles.rainLayer} aria-hidden="true" />;
}
