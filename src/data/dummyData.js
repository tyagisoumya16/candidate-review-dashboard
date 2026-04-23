export const candidates = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
  college: "ABC Institute",
  assignment_score: Math.floor(Math.random() * 100),
  video_score: Math.floor(Math.random() * 100),
  ats_score: Math.floor(Math.random() * 100),
  github_score: Math.floor(Math.random() * 100),
  communication_score: Math.floor(Math.random() * 100),
  reviewed: false,
}));