const quotes = [
  "每天都是新的開始。",
  "慢慢來，比較快。",
  "專注當下，就是最好的安排。",
  "你比自己想像中更堅強。",
  "把時間留給重要的人和事。",
  "保持好奇，持續成長。",
  "微小的進步，累積起來就是巨大的改變。"
];

const today = new Date();
const monthEl = document.getElementById("month");
const dayEl = document.getElementById("day");
const weekdayEl = document.getElementById("weekday");
const quoteEl = document.getElementById("quote");
const tearBtn = document.getElementById("tear-btn");

const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

function renderCalendar(date, quoteIndex) {
  if (monthEl) monthEl.textContent = `${date.getFullYear()}年 ${date.getMonth() + 1}月`;
  if (dayEl) dayEl.textContent = date.getDate();
  if (weekdayEl) weekdayEl.textContent = weekdays[date.getDay()];
  if (quoteEl) quoteEl.textContent = quotes[quoteIndex % quotes.length];
}

let currentIndex = today.getDate();
renderCalendar(today, currentIndex);

if (tearBtn) {
  tearBtn.addEventListener("click", () => {
    currentIndex++;
    renderCalendar(today, currentIndex);
  });
}
