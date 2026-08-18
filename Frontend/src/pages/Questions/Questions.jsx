import { useState, useEffect } from "react";
import { questionService } from "../../services/question.service";
import Input from "../../components/common/Input/Input";
import Select from "../../components/common/Select/Select";
import Button from "../../components/common/Button/Button";
import Card from "../../components/common/Card/Card";
import Spinner from "../../components/common/Spinner/Spinner";
import { CATEGORY_LIST } from "../../constants/categories";
import { DIFFICULTY_LIST } from "../../constants/difficulty";
import styles from "./Questions.module.css";

const Questions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  });
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    difficulty: "",
    topic: "",
  });
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    loadQuestions();
    loadTopics();
  }, [filters, pagination.page]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await questionService.getQuestions({
        ...filters,
        page: pagination.page,
        limit: pagination.limit,
      });
      setQuestions(data.questions);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message || "Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  const loadTopics = async () => {
    try {
      const data = await questionService.getTopics();
      setTopics(data);
    } catch (err) {
      console.error("Failed to load topics:", err);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      category: "",
      difficulty: "",
      topic: "",
    });
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <Spinner size="large" />
      </div>
    );
  }

  return (
    <div className={styles.questions}>
      <div className={styles.header}>
        <h1>Question Library</h1>
        <p>Browse and practice interview questions</p>
      </div>

      <div className={styles.filters}>
        <Input
          placeholder="Search questions..."
          value={filters.search}
          onChange={(e) => handleFilterChange("search", e.target.value)}
          className={styles.searchInput}
        />
        <Select
          value={filters.category}
          onChange={(e) => handleFilterChange("category", e.target.value)}
          options={["All Categories", ...CATEGORY_LIST]}
          className={styles.filterSelect}
        />
        <Select
          value={filters.difficulty}
          onChange={(e) => handleFilterChange("difficulty", e.target.value)}
          options={["All Difficulties", ...DIFFICULTY_LIST]}
          className={styles.filterSelect}
        />
        <Select
          value={filters.topic}
          onChange={(e) => handleFilterChange("topic", e.target.value)}
          options={["All Topics", ...topics]}
          className={styles.filterSelect}
        />
        <Button variant="secondary" onClick={handleClearFilters}>
          Clear Filters
        </Button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.grid}>
        {questions.length === 0 ? (
          <div className={styles.empty}>
            <p>No questions found</p>
          </div>
        ) : (
          questions.map((question) => (
            <Card key={question._id} className={styles.questionCard}>
              <div className={styles.questionContent}>
                <p className={styles.questionText}>{question.question}</p>
                <div className={styles.meta}>
                  <span className={styles.category}>{question.category}</span>
                  <span
                    className={`${styles.difficulty} ${styles[question.difficulty.toLowerCase()]}`}>
                    {question.difficulty}
                  </span>
                  {question.topic && (
                    <span className={styles.topic}>{question.topic}</span>
                  )}
                </div>
                {question.expectedConcepts?.length > 0 && (
                  <div className={styles.concepts}>
                    <span>Key concepts:</span>
                    {question.expectedConcepts.map((concept, i) => (
                      <span key={i} className={styles.conceptTag}>
                        {concept}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>

      {pagination.pages > 1 && (
        <div className={styles.pagination}>
          <Button
            variant="secondary"
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}>
            Previous
          </Button>
          <span className={styles.pageInfo}>
            Page {pagination.page} of {pagination.pages}
          </span>
          <Button
            variant="secondary"
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default Questions;
