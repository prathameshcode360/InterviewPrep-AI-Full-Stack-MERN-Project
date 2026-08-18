import { useState, useEffect } from "react";
import { progressService } from "../../services/progress.service";
import { interviewService } from "../../services/interview.service";
import Card from "../../components/common/Card/Card";
import Spinner from "../../components/common/Spinner/Spinner";
import styles from "./Analytics.module.css";

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(null);
  const [stats, setStats] = useState(null);
  const [categoryPerformance, setCategoryPerformance] = useState({});

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      const [progressData, statsData, categoryData] = await Promise.all([
        progressService.getProgress(),
        interviewService.getStats(),
        progressService.getCategoryPerformance(),
      ]);

      setProgress(progressData);
      setStats(statsData);
      setCategoryPerformance(categoryData);
    } catch (err) {
      setError(err.message || "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <Spinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        {error}
        <button onClick={loadAnalytics}>Retry</button>
      </div>
    );
  }

  const hasData =
    progress &&
    (progress.totalInterviews > 0 || progress.questionsPracticed > 0);

  return (
    <div className={styles.analytics}>
      <div className={styles.header}>
        <h1>Analytics</h1>
        <p>Track your preparation progress</p>
      </div>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>📊</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>
              {stats?.totalInterviews || 0}
            </span>
            <span className={styles.statLabel}>Total Interviews</span>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>📈</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>
              {stats?.averageScore || 0}%
            </span>
            <span className={styles.statLabel}>Average Score</span>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>⭐</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats?.bestScore || 0}%</span>
            <span className={styles.statLabel}>Best Score</span>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>💡</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>
              {stats?.totalQuestions || 0}
            </span>
            <span className={styles.statLabel}>Questions Practiced</span>
          </div>
        </Card>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Category Performance</h2>
        {hasData && Object.keys(categoryPerformance).length > 0 ? (
          <div className={styles.categoryGrid}>
            {Object.entries(categoryPerformance).map(([category, score]) => (
              <Card key={category} className={styles.categoryCard}>
                <div className={styles.categoryHeader}>
                  <span className={styles.categoryName}>{category}</span>
                  <span
                    className={`${styles.categoryScore} ${score >= 70 ? styles.good : score >= 50 ? styles.average : styles.poor}`}>
                    {score}%
                  </span>
                </div>
                <div className={styles.progressBar}>
                  <div
                    className={`${styles.progressFill} ${score >= 70 ? styles.good : score >= 50 ? styles.average : styles.poor}`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className={styles.emptyCard}>
            <p>Complete some interviews to see your category performance</p>
          </Card>
        )}
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Areas for Improvement</h2>
        {hasData && progress?.weakTopics?.length > 0 ? (
          <div className={styles.weakTopics}>
            {progress.weakTopics.map((topic) => (
              <span key={topic} className={styles.weakTopic}>
                {topic}
              </span>
            ))}
          </div>
        ) : (
          <Card className={styles.emptyCard}>
            <p>Great job! No weak areas identified yet. Keep practicing!</p>
          </Card>
        )}
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Strong Areas</h2>
        {hasData && progress?.strongTopics?.length > 0 ? (
          <div className={styles.strongTopics}>
            {progress.strongTopics.map((topic) => (
              <span key={topic} className={styles.strongTopic}>
                ✅ {topic}
              </span>
            ))}
          </div>
        ) : (
          <Card className={styles.emptyCard}>
            <p>Complete more interviews to identify your strong areas</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Analytics;
