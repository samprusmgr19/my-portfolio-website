import Link from "next/link";
import styles from "./CircularText.module.css";

const TEXT = "FIND MORE HERE • ";

const CircularText = () => {
  const step = 360 / TEXT.length; // spread characters evenly around the circle

  return (
    <Link className={styles.circleContainer} href="/about" aria-label="Find out more about me">
      {TEXT.split("").map((char, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{ transform: `rotate(${index * step}deg)` }}
        >
          {char}
        </span>
      ))}
    </Link>
  );
};

export default CircularText;
