function plural(n, forms) {
  return forms[
    n % 10 === 1 && n % 100 !== 11
      ? 0
      : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)
      ? 1
      : 2
  ];
}

function updateTimer() {
  const now = new Date();
  const year = now.getMonth() < 9 ? now.getFullYear() : now.getFullYear() + 1;
  const start = new Date(year, 9, 2, 0, 0, 0);
  const end = new Date(start.getFullYear() + 5, 9, 2, 0, 0, 0);
  let diff = end - now;
  if (diff < 0) diff = 0;

  let years = end.getFullYear() - now.getFullYear();
  if (now.getMonth() > 9 || (now.getMonth() === 9 && now.getDate() > 2)) {
    years--;
  }
  let tempDate = new Date(now);
  tempDate.setFullYear(tempDate.getFullYear() + years);
  let daysMs = end - tempDate;
  let days = Math.floor(daysMs / (1000 * 60 * 60 * 24));
  let hours = Math.floor((daysMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((daysMs % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((daysMs % (1000 * 60)) / 1000);

  let parts = [];
  if (years > 0)
    parts.push(years + " " + plural(years, ["год", "года", "лет"]));
  if (days > 0) parts.push(days + " " + plural(days, ["день", "дня", "дней"]));
  if (hours > 0)
    parts.push(hours + " " + plural(hours, ["час", "часа", "часов"]));
  if (minutes > 0)
    parts.push(minutes + " " + plural(minutes, ["минута", "минуты", "минут"]));
  parts.push(seconds + " " + plural(seconds, ["секунда", "секунды", "секунд"]));

  document.getElementById("timer").textContent =
    diff > 0 ? "Осталось: " + parts.join(", ") : "Таймер завершён!";
}

document.addEventListener("DOMContentLoaded", function () {
  updateTimer();
  setInterval(updateTimer, 1000);
});
