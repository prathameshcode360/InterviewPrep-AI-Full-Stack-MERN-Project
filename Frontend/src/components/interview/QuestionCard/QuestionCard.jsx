import Card from "../../common/Card/Card";
import styles from "./QuestionCard.module.css";

const QuestionCard = ({
  question,
  index,
  total,
  onAnswer,
  showAnswer = false,
}) => {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <span className={styles.index}>
          Question {index + 1} of {total}
        </span>
        <span className={styles.difficulty}>{question.difficulty}</span>
      </div>
      <div className={styles.question}>
        <p>{question.question}</p>
        {question.expectedConcepts?.length > 0 && (
          <div className={styles.concepts}>
            <span className={styles.conceptsLabel}>Key concepts:</span>
            <div className={styles.tags}>
              {question.expectedConcepts.map((concept, i) => (
                <span key={i} className={styles.tag}>
                  {concept}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      {showAnswer && question.userAnswer && (
        <div className={styles.answer}>
          <h4>Your Answer:</h4>
          <p>{question.userAnswer}</p>
        </div>
      )}
      {showAnswer && question.aiFeedback && (
        <div className={styles.feedback}>
          <div className={styles.feedbackScore}>
            <span className={styles.scoreLabel}>Score:</span>
            <span className={styles.scoreValue}>
              {question.aiFeedback.score}/10
            </span>
          </div>
          <p className={styles.feedbackText}>
            {question.aiFeedback.evaluation}
          </p>
        </div>
      )}
    </Card>
  );
};

export default QuestionCard;
