import { useState } from "react";
import { aiService } from "../../services/ai.service";
import Button from "../../components/common/Button/Button";
import Card from "../../components/common/Card/Card";
import Spinner from "../../components/common/Spinner/Spinner";
import styles from "./AIAssistant.module.css";

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI interview preparation assistant. Ask me anything about interview preparation, technical concepts, or get personalized advice!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const suggestedQuestions = [
    "Explain closures in JavaScript",
    "What are common React interview questions?",
    "How to prepare for a frontend interview?",
    "What is the event loop?",
    "Explain the virtual DOM",
    "Give me a preparation plan for 1 week",
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await aiService.askAssistant(input);
      const assistantMessage = { role: "assistant", content: response };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err.message || "Failed to get response");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm sorry, I'm having trouble processing your request. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
  };

  return (
    <div className={styles.assistant}>
      <div className={styles.header}>
        <h1>AI Assistant</h1>
        <p>Get personalized interview preparation help</p>
      </div>

      <Card className={styles.chatContainer}>
        <div className={styles.messages}>
          {messages.map((message, index) => (
            <div
              key={index}
              className={`${styles.message} ${styles[message.role]}`}>
              <div className={styles.messageAvatar}>
                {message.role === "assistant" ? "🤖" : "👤"}
              </div>
              <div className={styles.messageContent}>
                <div className={styles.messageText}>{message.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className={`${styles.message} ${styles.assistant}`}>
              <div className={styles.messageAvatar}>🤖</div>
              <div className={styles.messageContent}>
                <Spinner size="small" />
              </div>
            </div>
          )}
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.suggestions}>
          <p className={styles.suggestionsTitle}>Suggested Questions:</p>
          <div className={styles.suggestionsList}>
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                className={styles.suggestionBtn}
                onClick={() => handleSuggestionClick(question)}>
                {question}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.inputArea}>
          <textarea
            className={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about interview preparation..."
            rows={2}
            disabled={loading}
          />
          <Button
            variant="primary"
            onClick={handleSend}
            loading={loading}
            disabled={!input.trim()}
            className={styles.sendBtn}>
            Send
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AIAssistant;
