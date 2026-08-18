import { formatDate } from "../../../utils/formatDate";
import Card from "../../common/Card/Card";
import styles from "./RecentInterviews.module.css";

const RecentInterviews = ({ interviews }) => {
  if (!interviews || interviews.length === 0) {
    return (
      <Card className={styles.emptyCard}>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>🎯</span>
          <h3>No Interviews Yet</h3>
          <p>Start your first AI interview to track your progress!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={styles.container}>
      <div className={styles.header}>
        <h3>Recent Interviews</h3>
        <span className={styles.count}>{interviews.length} total</span>
      </div>
      <div className={styles.list}>
        {interviews.map((interview) => (
          <div key={interview._id} className={styles.item}>
            <div className={styles.itemInfo}>
              <div className={styles.itemHeader}>
                <span className={styles.itemCategory}>
                  {interview.category}
                </span>
                <span
                  className={`${styles.itemDifficulty} ${styles[interview.difficulty?.toLowerCase()]}`}>
                  {interview.difficulty}
                </span>
              </div>
              <div className={styles.itemDetails}>
                <span>📅 {formatDate(interview.createdAt)}</span>
                <span>📝 {interview.answeredQuestions || 0} questions</span>
              </div>
            </div>
            <div className={styles.itemScore}>
              <span className={styles.scoreValue}>
                {interview.overallScore || 0}%
              </span>
              <span className={styles.scoreLabel}>Score</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentInterviews;
