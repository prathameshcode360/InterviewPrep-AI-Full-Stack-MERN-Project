import Card from "../../common/Card/Card";
import styles from "./StatsCards.module.css";

const StatsCards = ({ stats }) => {
  if (!stats) {
    return (
      <div className={styles.statsGrid}>
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className={styles.skeleton}>
            <div className={styles.skeletonContent}>
              <div className={styles.skeletonTitle}></div>
              <div className={styles.skeletonValue}></div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  const cards = [
    {
      icon: "🎯",
      label: "Total Interviews",
      value: stats.totalInterviews || 0,
    },
    {
      icon: "📈",
      label: "Average Score",
      value: stats.averageScore ? `${stats.averageScore}%` : "N/A",
    },
    {
      icon: "⭐",
      label: "Best Score",
      value: stats.bestScore ? `${stats.bestScore}%` : "N/A",
    },
    {
      icon: "💡",
      label: "Questions Practiced",
      value: stats.totalQuestions || 0,
    },
  ];

  return (
    <div className={styles.statsGrid}>
      {cards.map((card, index) => (
        <Card key={index} className={styles.statCard}>
          <div className={styles.statIcon}>{card.icon}</div>
          <div className={styles.statContent}>
            <p className={styles.statLabel}>{card.label}</p>
            <p className={styles.statValue}>{card.value}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
