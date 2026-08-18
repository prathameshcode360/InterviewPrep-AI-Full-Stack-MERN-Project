import styles from "./Card.module.css";

const Card = ({ children, className = "", variant = "default" }) => {
  return (
    <div className={`${styles.card} ${styles[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
