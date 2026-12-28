import Image from "next/image";
import styles from "./CircularLogo.module.css";

const CircularLogo = ({ src, alt, size = 50 }) => {
  return (
    <div className={styles.logoContainer} style={{ width: size, height: size }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${size}px`}
        className={`${styles.logoImage} object-cover`}
      />
    </div>
  );
};

export default CircularLogo;
