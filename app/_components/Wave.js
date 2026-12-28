import styles from "./Wave.module.css";
import RingButton from "./RingButton";

const Wave = () => {
  return (
    <div className={styles.waveContainer}>
      <RingButton />
      <svg
        aria-hidden="true"
        className={styles.wave}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          className={styles.wavePath1}
          d="M0,128L60,138.7C120,149,240,171,360,160C480,149,600,107,720,101.3C840,96,960,128,1080,128C1200,128,1320,96,1380,80L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>
      <svg
        aria-hidden="true"
        className={styles.wave}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        style={{ top: "20px" }}
      >
        <path
          className={styles.wavePath2}
          d="M0,224L60,197.3C120,171,240,117,360,96C480,75,600,85,720,117.3C840,149,960,203,1080,197.3C1200,192,1320,128,1380,96L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>
      <svg
        aria-hidden="true"
        className={styles.wave}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        style={{ top: "40px" }}
      >
        <path
          className={styles.wavePath3}
          d="M0,288L60,261.3C120,235,240,181,360,165.3C480,149,600,171,720,160C840,149,960,107,1080,112C1200,117,1320,171,1380,192L1440,213.3L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
};

export default Wave;
