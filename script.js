const quotes = [
  "Practice makes progress not perfection.",
  "Typing fast comes from typing accurately.",
  "Learning to code improves logical thinking.",
  "Consistency is the key to mastery."
];

const quoteEl = document.getElementById("quote");
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart");

let time = 0;
let timer = null;
let started = false;

function loadQuote() {
  quoteEl.innerText = quotes[Math.floor(Math.random() * quotes.length)];
}

loadQuote();

input.addEventListener("input", () => {
  if (!started) {
    started = true;
    timer = setInterval(() => {
      time++;
      timeEl.innerText = time;
      calculateStats();
    }, 1000);
  }

  calculateStats();
});

function calculateStats() {
  const typed = input.value;
  const quote = quoteEl.innerText;

  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === quote[i]) correct++;
  }

  const accuracy = typed.length === 0 ? 100 : Math.floor((correct / typed.length) * 100);
  accuracyEl.innerText = accuracy;

  const words = typed.trim().split(/\s+/).length;
  const wpm = time > 0 ? Math.floor((words / time) * 60) : 0;
  wpmEl.innerText = wpm;
}

restartBtn.addEventListener("click", () => {
  clearInterval(timer);
  time = 0;
  started = false;
  timeEl.innerText = 0;
  wpmEl.innerText = 0;
  accuracyEl.innerText = 100;
  input.value = "";
  loadQuote();
});
