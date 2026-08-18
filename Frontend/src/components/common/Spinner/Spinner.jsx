import styles from "./Spinner.module.css";

const Spinner = ({ size = "medium" }) => {
  return (
    <div className={`${styles.spinner} ${styles[size]}`}>
      <div className={styles.circle}></div>
      <div className={styles.circle}></div>
      <div className={styles.circle}></div>
    </div>
  );
};

export default Spinner;
