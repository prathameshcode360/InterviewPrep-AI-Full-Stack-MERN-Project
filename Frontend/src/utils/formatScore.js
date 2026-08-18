export const formatScore = (score) => {
  if (score === undefined || score === null) return "N/A";
  if (score > 100) return "100%";
  if (score < 0) return "0%";
  return `${Math.round(score)}%`;
};

export const getScoreColor = (score) => {
  if (score >= 80) return "success";
  if (score >= 60) return "warning";
  return "danger";
};

export const getScoreEmoji = (score) => {
  if (score >= 90) return "🌟";
  if (score >= 70) return "😊";
  if (score >= 50) return "🤔";
  return "😅";
};
