export const calculateOverallScore = (questions) => {
  if (!questions || questions.length === 0) return 0;

  const totalScore = questions.reduce(
    (sum, q) => sum + (q.aiFeedback?.score || 0),
    0,
  );
  const maxScore = questions.length * 10;
  return Math.round((totalScore / maxScore) * 100);
};

export const calculateAverageScore = (scores) => {
  if (!scores || scores.length === 0) return 0;
  const sum = scores.reduce((a, b) => a + b, 0);
  return Math.round(sum / scores.length);
};

export const getCategoryPerformance = (interviews) => {
  const categoryMap = new Map();

  interviews.forEach((interview) => {
    const category = interview.category;
    if (!categoryMap.has(category)) {
      categoryMap.set(category, { total: 0, count: 0 });
    }
    const data = categoryMap.get(category);
    data.total += interview.overallScore;
    data.count += 1;
  });

  const result = {};
  categoryMap.forEach((value, key) => {
    result[key] = Math.round(value.total / value.count);
  });

  return result;
};
