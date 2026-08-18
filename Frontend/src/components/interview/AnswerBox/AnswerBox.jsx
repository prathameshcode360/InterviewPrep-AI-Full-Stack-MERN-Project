import { useState } from "react";
import Button from "../../common/Button/Button";
import styles from "./AnswerBox.module.css";

const AnswerBox = ({
  onSubmit,
  onSkip,
  loading = false,
  placeholder = "Type your answer here...",
}) => {
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    if (!answer.trim()) return;
    onSubmit(answer);
    setAnswer("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <div className={styles.answerBox}>
      <textarea
        className={styles.textarea}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={5}
        disabled={loading}
      />
      <div className={styles.actions}>
        <Button
          variant="primary"
          onClick={handleSubmit}
          loading={loading}
          disabled={!answer.trim()}>
          Submit Answer
        </Button>
        {onSkip && (
          <Button variant="secondary" onClick={onSkip} disabled={loading}>
            Skip Question
          </Button>
        )}
      </div>
      <div className={styles.hint}>
        <span>💡 Press Ctrl+Enter to submit</span>
      </div>
    </div>
  );
};

export default AnswerBox;
