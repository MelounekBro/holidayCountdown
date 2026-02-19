import { fetchNextHoliday } from './api.js';
import { getCountdown } from './countdown.js';

let currentDate = null;

async function load(country) {
  const holiday = await fetchNextHoliday(country);
  currentDate = holiday.date;
  document.getElementById('name').textContent = holiday.localName;
  document.getElementById('date').textContent = holiday.date;
}

function tick() {
  if (!currentDate) return;
  const { days, hours, minutes, seconds } = getCountdown(currentDate);
  document.getElementById('countdown').textContent =
    `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
}


document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => load(btn.dataset.country));
});

load('CZ');
setInterval(tick, 1000);