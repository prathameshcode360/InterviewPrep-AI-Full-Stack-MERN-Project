import { formatDate } from "../../../utils/formatDate";
import { formatScore } from "../../../utils/formatScore";
import Card from "../../common/Card/Card";
import styles from "./InterviewCard.module.css";

const InterviewCard = ({ interview, onClick }) => {
  const handleClick = () => {
    if (onClick) onClick(interview._id);
  };

  return (
    <Card className={styles.card} onClick={handleClick}>
      <div className={styles.header}>
        <span className={styles.category}>{interview.category}</span>
        <span
          className={`${styles.difficulty} ${styles[interview.difficulty?.toLowerCase()]}`}>
          {interview.difficulty}
        </span>
      </div>
      <div className={styles.content}>
        <div className={styles.info}>
          <div className={styles.score}>
            <span className={styles.scoreValue}>
              {formatScore(interview.overallScore)}
            </span>
            <span className={styles.scoreLabel}>Score</span>
          </div>
          <div className={styles.details}>
            <span>
              📝 {interview.answeredQuestions || 0}/
              {interview.totalQuestions || 0}
            </span>
            <span>📅 {formatDate(interview.createdAt)}</span>
          </div>
        </div>
        <div className={styles.status}>
          <span
            className={`${styles.statusBadge} ${interview.status === "Completed" ? styles.completed : styles.inProgress}`}>
            {interview.status}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default InterviewCard;
