import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { interviewService } from "../../services/interview.service";
import { questionService } from "../../services/question.service";
import { aiService } from "../../services/ai.service";
import Button from "../../components/common/Button/Button";
import Select from "../../components/common/Select/Select";
import Card from "../../components/common/Card/Card";
import Spinner from "../../components/common/Spinner/Spinner";
import AIInterviewer from "../../components/ai/AIInterviewer/AIInterviewer";
import AIFeedback from "../../components/ai/AIFeedback/AIFeedback";
import { CATEGORY_LIST } from "../../constants/categories";
import { DIFFICULTY_LIST } from "../../constants/difficulty";
import styles from "./Practice.module.css";

const Practice = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState("configure"); // configure, interview, results
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [interview, setInterview] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [report, setReport] = useState(null);
  const [config, setConfig] = useState({
    targetRole: "Software Engineer",
    category: "JavaScript",
    difficulty: "Medium",
    numberOfQuestions: 10,
  });

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Software Engineer",
  ];

  const handleConfigChange = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const startInterview = async () => {
    try {
      setLoading(true);
      setError(null);
      const interviewData = await interviewService.createInterview(config);
      setInterview(interviewData);
      setStep("interview");
    } catch (err) {
      setError(err.message || "Failed to start interview");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSubmit = async (answer, questionIndex) => {
    try {
      setLoading(true);
      const updatedInterview = await interviewService.submitAnswer(
        interview._id,
        {
          questionIndex,
          answer,
        },
      );
      setInterview(updatedInterview);
    } catch (err) {
      setError(err.message || "Failed to submit answer");
    } finally {
      setLoading(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < interview.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleCompleteInterview = async () => {
    try {
      setLoading(true);
      const completedInterview = await interviewService.completeInterview(
        interview._id,
      );
      setInterview(completedInterview);

      // Generate report
      const reportData = {
        overallScore: completedInterview.overallScore,
        strengths: completedInterview.strengths,
        weaknesses: completedInterview.weaknesses,
        recommendations: completedInterview.recommendations,
        topicsToStudy: completedInterview.report?.topicsToStudy || [],
        overallAssessment: completedInterview.report?.overallAssessment || "",
        answeredQuestions: completedInterview.answeredQuestions,
        totalQuestions: completedInterview.totalQuestions,
      };
      setReport(reportData);
      setStep("results");
    } catch (err) {
      setError(err.message || "Failed to complete interview");
    } finally {
      setLoading(false);
    }
  };

  const resetPractice = () => {
    setStep("configure");
    setInterview(null);
    setCurrentQuestionIndex(0);
    setReport(null);
    setError(null);
  };

  if (step === "configure") {
    return (
      <div className={styles.practice}>
        <div className={styles.header}>
          <h1>Practice Interview</h1>
          <p>Configure your practice session</p>
        </div>

        <Card className={styles.configCard}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              startInterview();
            }}>
            <div className={styles.formGroup}>
              <Select
                label="Target Role"
                value={config.targetRole}
                onChange={(e) =>
                  handleConfigChange("targetRole", e.target.value)
                }
                options={roles}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <Select
                label="Category"
                value={config.category}
                onChange={(e) => handleConfigChange("category", e.target.value)}
                options={CATEGORY_LIST}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <Select
                label="Difficulty"
                value={config.difficulty}
                onChange={(e) =>
                  handleConfigChange("difficulty", e.target.value)
                }
                options={DIFFICULTY_LIST}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Number of Questions
                <select
                  value={config.numberOfQuestions}
                  onChange={(e) =>
                    handleConfigChange(
                      "numberOfQuestions",
                      parseInt(e.target.value),
                    )
                  }
                  className={styles.select}>
                  {[5, 10, 15, 20].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading}
              fullWidth>
              Start Practice
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  if (step === "interview" && interview) {
    return (
      <div className={styles.interview}>
        <Button
          variant="secondary"
          onClick={resetPractice}
          className={styles.backBtn}>
          ← Back to Configure
        </Button>
        <AIInterviewer
          interview={interview}
          currentQuestionIndex={currentQuestionIndex}
          onAnswerSubmit={handleAnswerSubmit}
          onNext={handleNextQuestion}
          onComplete={handleCompleteInterview}
          loading={loading}
        />
        {error && <div className={styles.error}>{error}</div>}
      </div>
    );
  }

  if (step === "results" && report) {
    return (
      <div className={styles.results}>
        <div className={styles.header}>
          <h1>Interview Complete! 🎉</h1>
          <p>Here's your performance summary</p>
        </div>

        <AIFeedback feedback={report} />

        <div className={styles.actions}>
          <Button variant="primary" onClick={resetPractice}>
            Practice Again
          </Button>
          <Button variant="secondary" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.loading}>
      <Spinner size="large" />
    </div>
  );
};

export default Practice;
