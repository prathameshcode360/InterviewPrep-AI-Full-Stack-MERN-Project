import { useState } from "react";
import Button from "../../common/Button/Button";
import Card from "../../common/Card/Card";
import Spinner from "../../common/Spinner/Spinner";
import styles from "./AIInterviewer.module.css";

const AIInterviewer = ({
  interview,
  currentQuestionIndex,
  onAnswerSubmit,
  onNext,
  onComplete,
  loading = false,
}) => {
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = interview?.questions?.[currentQuestionIndex];
  const isLastQuestion =
    currentQuestionIndex === (interview?.questions?.length || 0) - 1;

  const handleSubmit = async () => {
    if (!answer.trim()) return;

    setIsSubmitting(true);
    try {
      await onAnswerSubmit(answer, currentQuestionIndex);
      setAnswer("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete();
    } else {
      onNext();
    }
  };

  if (!interview || !currentQuestion) {
    return (
      <div className={styles.empty}>
        <p>No interview data available</p>
      </div>
    );
  }

  return (
    <div className={styles.interviewer}>
      <div className={styles.header}>
        <div className={styles.progress}>
          <span className={styles.questionCount}>
            Question {currentQuestionIndex + 1} of {interview.questions.length}
          </span>
          <span className={styles.difficulty}>{interview.difficulty}</span>
        </div>
        <div className={styles.category}>{interview.category}</div>
      </div>

      <Card className={styles.questionCard}>
        <div className={styles.question}>
          <h3>Question:</h3>
          <p>{currentQuestion.question?.question}</p>
        </div>

        {currentQuestion.aiFeedback?.followUpQuestion && (
          <div className={styles.followUp}>
            <h4>🤔 Follow-up Question:</h4>
            <p>{currentQuestion.aiFeedback.followUpQuestion}</p>
          </div>
        )}
      </Card>

      {currentQuestion.userAnswer ? (
        <Card className={styles.feedbackCard}>
          <div className={styles.feedback}>
            <div className={styles.score}>
              <span className={styles.scoreLabel}>Score:</span>
              <span className={styles.scoreValue}>
                {currentQuestion.aiFeedback?.score}/10
              </span>
            </div>
            <div className={styles.evaluation}>
              <p>{currentQuestion.aiFeedback?.evaluation}</p>
            </div>
            {currentQuestion.aiFeedback?.strengths?.length > 0 && (
              <div className={styles.strengths}>
                <h4>✅ Strengths:</h4>
                <ul>
                  {currentQuestion.aiFeedback.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
            {currentQuestion.aiFeedback?.weaknesses?.length > 0 && (
              <div className={styles.weaknesses}>
                <h4>📝 Areas to Improve:</h4>
                <ul>
                  {currentQuestion.aiFeedback.weaknesses.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}
            {currentQuestion.aiFeedback?.improvementTip && (
              <div className={styles.tip}>
                <h4>💡 Improvement Tip:</h4>
                <p>{currentQuestion.aiFeedback.improvementTip}</p>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <Card className={styles.answerCard}>
          <div className={styles.answerSection}>
            <label htmlFor="answer" className={styles.answerLabel}>
              Your Answer:
            </label>
            <textarea
              id="answer"
              className={styles.answerInput}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={5}
              disabled={loading || isSubmitting}
            />
            <Button
              variant="primary"
              onClick={handleSubmit}
              loading={isSubmitting}
              disabled={!answer.trim()}
              className={styles.submitBtn}>
              Submit Answer
            </Button>
          </div>
        </Card>
      )}

      {currentQuestion.userAnswer && (
        <div className={styles.actions}>
          <Button variant="primary" onClick={handleNext} loading={loading}>
            {isLastQuestion ? "Complete Interview" : "Next Question →"}
          </Button>
        </div>
      )}

      {loading && (
        <div className={styles.loadingOverlay}>
          <Spinner size="large" />
          <p>AI is analyzing your answer...</p>
        </div>
      )}
    </div>
  );
};

export default AIInterviewer;
