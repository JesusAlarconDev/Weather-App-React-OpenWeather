export const formatUnixToCityTime = (unixSeconds, tzOffsetSeconds) => {
  const d = new Date((unixSeconds + tzOffsetSeconds) * 1000);
  return d.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC'
  });
}

export const formatDate = (dt_txt) => {
  const date = new Date(dt_txt);
  const today = new Date();

  const sameDay = date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate();

  if (sameDay) return "HOY";

  const months = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEPT", "OCT", "NOV", "DIC"];
  const day = String(date.getDate());
  const monthAbbr = months[date.getMonth()];
  return `${day} ${monthAbbr}`;
};

export const formatTime = (dt_txt) => {
  const date = new Date(dt_txt);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};