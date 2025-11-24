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
  },
  {
    text: "What is the safest way to create a password?",
    options: ["Use your name", "Use a strong and unique password", "Use 123456", "Use your birthdate"],
    correct: 1,
    explanation: "Strong and unique passwords are harder to guess."
  },
  {
    text: "What does 2FA stand for?",
    options: ["Two Fast Access", "Two Factor Authentication", "Two File Access", "Transfer File Authorization"],
    correct: 1,
    explanation: "2FA provides an extra layer of security."
  },
  {
    text: "Which file is MOST dangerous to open from an unknown email?",
    options: [".txt", ".jpg", ".exe", ".mp3"],
    correct: 2,
    explanation: ".exe files can contain harmful malware."
  },
  {
    text: "What is ransomware?",
    options: ["Software that cleans your system", "Malware that locks data for ransom", "A game", "Antivirus"],
    correct: 1,
    explanation: "Ransomware encrypts files and demands money."
  },
  {
    text: "Which of the following is a cyber threat?",
    options: ["Phishing", "Strong passwords", "Software updates", "2FA"],
    correct: 0,
    explanation: "Phishing is a common cyber threat."
  },
  {
    text: "Which action is unsafe online?",
    options: ["Avoiding suspicious links", "Clicking unknown links", "Using HTTPS websites", "Updating passwords"],
    correct: 1,
    explanation: "Unknown links can lead to scams or malware."
  },
  {
    text: "What does a firewall do?",
    options: ["Boosts internet speed", "Protects your network from attacks", "Saves passwords", "Plays videos"],
    correct: 1,
    explanation: "A firewall monitors and filters incoming and outgoing traffic."
  },
  {
    text: "Which of the following helps keep your device safe?",
    options: ["Ignoring updates", "Installing updates regularly", "Using the same password everywhere", "Turning off antivirus"],
    correct: 1,
    explanation: "Updates fix bugs and patch security vulnerabilities."
  },
  {
    text: "What should you do if your account gets hacked?",
    options: ["Do nothing", "Change password immediately", "Tell no one", "Delete your browser"],
    correct: 1,
    explanation: "Changing password helps secure your account again."
  },
  {
    text: "What does 'malware' stand for?",
    options: ["Malicious Software", "Mail Software", "Main Hardware", "Mega Ware"],
    correct: 0,
    explanation: "Malware refers to harmful software designed to damage systems."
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
