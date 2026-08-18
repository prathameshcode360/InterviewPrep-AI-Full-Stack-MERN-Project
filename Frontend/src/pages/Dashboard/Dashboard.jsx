import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { interviewService } from "../../services/interview.service";
import { progressService } from "../../services/progress.service";
import { aiService } from "../../services/ai.service";
import StatsCards from "../../components/dashboard/StatsCards/StatsCards";
import RecentInterviews from "../../components/dashboard/RecentInterviews/RecentInterviews";
import ProgressOverview from "../../components/dashboard/ProgressOverview/ProgressOverview";
import Card from "../../components/common/Card/Card";
import Spinner from "../../components/common/Spinner/Spinner";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [recentInterviews, setRecentInterviews] = useState([]);
  const [categoryPerformance, setCategoryPerformance] = useState({});
  const [weakTopics, setWeakTopics] = useState([]);
  const [aiRecommendation, setAiRecommendation] = useState("");

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const [statsData, progressData, weakData] = await Promise.all([
          interviewService.getStats(),
          progressService.getProgress(),
          progressService.getWeakTopics(),
        ]);

        setStats(statsData);
        setRecentInterviews(statsData.recentInterviews || []);
        setCategoryPerformance(progressData.categoryPerformance || {});
        setWeakTopics(weakData);

        // Get AI recommendation
        if (weakData.length > 0) {
          const recommendation = await aiService.askAssistant(
            `Based on these weak topics: ${weakData.join(", ")}, what should I focus on next?`,
          );
          setAiRecommendation(recommendation);
        }
      } catch (error) {
        console.error("Error loading dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className={styles.loading}>
        <Spinner size="large" />
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <p className={styles.subtitle}>
          Target Role:{" "}
          <strong>{user?.targetRole || "Software Engineer"}</strong>
        </p>
      </div>

      <StatsCards stats={stats} />

      <div className={styles.grid}>
        <div className={styles.gridLeft}>
          <RecentInterviews interviews={recentInterviews} />
        </div>
        <div className={styles.gridRight}>
          <ProgressOverview
            categoryPerformance={categoryPerformance}
            weakTopics={weakTopics}
          />
        </div>
      </div>

      {aiRecommendation && (
        <Card className={styles.recommendation}>
          <h3>🎯 AI Recommendation</h3>
          <p>{aiRecommendation}</p>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
