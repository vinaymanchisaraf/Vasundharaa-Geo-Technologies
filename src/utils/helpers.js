export const clamp = (value, min = 0, max = 100) =>
  Math.min(Math.max(value, min), max);

export const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const milliseconds = ms % 1000;
  return `${seconds}.${milliseconds.toString().padStart(3, "0")}s`;
};
