const questions = [
  {
    text: "What is phishing?",
    options: ["Encryption", "Fake messages to steal data", "Data backup", "Firewall"],
    correct: 1,
    explanation: "Phishing is tricking users with fake emails/messages."
  },
  {
    text: "A secure website uses:",
    options: ["http://", "https://", "ftp://", "file://"],
    correct: 1,
    explanation: "HTTPS means encrypted and safer."
  }
];

let index = 0;
let score = 0;

const app = document.getElementById('app');

function loadQuestion() {
  const q = questions[index];

  app.innerHTML = `
  <div class="q">
    <h3>Q${index + 1}. ${q.text}</h3>
    ${q.options.map((opt, i) => `
      <div><label><input type="radio" name="opt" value="${i}"> ${opt}</label></div>
    `).join("")}
    <button onclick="submitAnswer()">Submit</button>
    <div id="feedback"></div>
  </div>`;
}

function submitAnswer() {
  const select = document.querySelector("input[name='opt']:checked");
  if (!select) { alert("Choose one option!"); return; }

  const chosen = Number(select.value);
  const correct = questions[index].correct;

  const fb = document.getElementById("feedback");

  if (chosen === correct) {
    score++;
    fb.innerHTML = `<div class="correct">Correct! ${questions[index].explanation}</div>`;
  } else {
    fb.innerHTML = `<div class="wrong">Wrong. ${questions[index].explanation}</div>`;
  }

  index++;
  setTimeout(() => {
    if (index < questions.length) loadQuestion();
    else showResult();
  }, 1200);
}

function showResult() {
  app.innerHTML = `
    <div class="q">
      <h2>Quiz Completed!</h2>
      <p>Your Score: ${score}/${questions.length}</p>
      <button onclick="location.reload()">Try Again</button>
    </div>
  `;
}

loadQuestion();
