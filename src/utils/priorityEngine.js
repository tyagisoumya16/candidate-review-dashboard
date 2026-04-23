export const calculatePriority = (c) => {
  const score =
    0.3 * c.assignment_score +
    0.25 * c.video_score +
    0.2 * c.ats_score +
    0.15 * c.github_score +
    0.1 * c.communication_score;

  if (score >= 80) return "P0";
  if (score >= 65) return "P1";
  if (score >= 50) return "P2";
  return "P3";
};