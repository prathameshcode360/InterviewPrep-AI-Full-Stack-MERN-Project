import Card from "../../common/Card/Card";
import styles from "./AIFeedback.module.css";

const AIFeedback = ({ feedback }) => {
  if (!feedback) {
    return null;
  }

  return (
    <div className={styles.feedback}>
      <Card className={styles.scoreCard}>
        <div className={styles.scoreContainer}>
          <div className={styles.scoreCircle}>
            <span className={styles.scoreNumber}>
              {feedback.overallScore || 0}%
            </span>
            <span className={styles.scoreLabel}>Overall Score</span>
          </div>
          <div className={styles.scoreStats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>
                {feedback.answeredQuestions || 0}
              </span>
              <span className={styles.statLabel}>Answered</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>
                {feedback.totalQuestions || 0}
              </span>
              <span className={styles.statLabel}>Total</span>
            </div>
          </div>
        </div>
      </Card>

      {feedback.strengths?.length > 0 && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>✅ Strengths</h3>
          <ul className={styles.list}>
            {feedback.strengths.map((strength, index) => (
              <li key={index} className={styles.listItem}>
                <span className={styles.bullet}>✓</span>
                {strength}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {feedback.weaknesses?.length > 0 && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>📝 Areas to Improve</h3>
          <ul className={styles.list}>
            {feedback.weaknesses.map((weakness, index) => (
              <li key={index} className={styles.listItem}>
                <span className={styles.bullet}>•</span>
                {weakness}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {feedback.recommendations?.length > 0 && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>🎯 Recommendations</h3>
          <ul className={styles.list}>
            {feedback.recommendations.map((recommendation, index) => (
              <li key={index} className={styles.listItem}>
                <span className={styles.bullet}>→</span>
                {recommendation}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {feedback.topicsToStudy?.length > 0 && (
        <Card className={styles.section}>
          <h3 className={styles.sectionTitle}>📚 Topics to Study</h3>
          <div className={styles.tags}>
            {feedback.topicsToStudy.map((topic, index) => (
              <span key={index} className={styles.tag}>
                {topic}
              </span>
            ))}
          </div>
        </Card>
      )}

      {feedback.overallAssessment && (
        <Card className={styles.assessment}>
          <h3 className={styles.sectionTitle}>📋 Overall Assessment</h3>
          <p className={styles.assessmentText}>{feedback.overallAssessment}</p>
        </Card>
      )}
    </div>
  );
};

export default AIFeedback;
