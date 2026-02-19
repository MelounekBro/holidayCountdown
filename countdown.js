
export function getCountdown(dateStr) {
  const [y, m, d] = dateStr.split('-');
  const diff = new Date(y, m - 1, d) - new Date();
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}