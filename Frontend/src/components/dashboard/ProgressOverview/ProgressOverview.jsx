import Card from "../../common/Card/Card";
import styles from "./ProgressOverview.module.css";

const ProgressOverview = ({ categoryPerformance, weakTopics }) => {
  const categories = Object.entries(categoryPerformance || {});
  const hasData = categories.length > 0;

  return (
    <Card className={styles.container}>
      <div className={styles.header}>
        <h3>Progress Overview</h3>
      </div>

      {hasData ? (
        <>
          <div className={styles.chart}>
            {categories.slice(0, 6).map(([category, score]) => (
              <div key={category} className={styles.barWrapper}>
                <div className={styles.barLabel}>
                  <span>{category}</span>
                  <span className={styles.barScore}>{score}%</span>
                </div>
                <div className={styles.barTrack}>
                  <div
                    className={`${styles.barFill} ${score < 60 ? styles.weak : score < 80 ? styles.medium : styles.strong}`}
                    style={{ width: `${Math.min(score, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {weakTopics && weakTopics.length > 0 && (
            <div className={styles.weakAreas}>
              <h4>🎯 Areas to Improve</h4>
              <div className={styles.weakTags}>
                {weakTopics.slice(0, 5).map((topic) => (
                  <span key={topic} className={styles.weakTag}>
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className={styles.emptyState}>
          <p>Complete your first interview to see your progress!</p>
        </div>
      )}
    </Card>
  );
};

export default ProgressOverview;
