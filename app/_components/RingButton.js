import Image from "next/image";
import styles from "./RingButton.module.css";
import CircularText from "./CircularText";

export default function RingButton() {
  return (
    <div className={styles.ringContainer}>
      <CircularText />

      <div className={`${styles.ring} ${styles.innerRing}`}>
        <div className="flex flex-row justify-center py-0 ">
          <Image src="/gear-solid.svg" alt="Gear Icon" width={26} height={26} />
        </div>
      </div>
    </div>
  );
}
