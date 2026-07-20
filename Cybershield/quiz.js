const QUIZ = [
  {
    scam: "Phishing",
    q: "What's the safest way to check if a link is genuine?",
    options: [
      "Click it to see where it goes",
      "Type the official website address yourself instead of clicking",
      "Trust it if the URL has HTTPS",
      "Reply to the sender asking if it's real"
    ],
    answer: 1
  },
  {
    scam: "OTP Fraud",
    q: "Someone calls claiming to be from your bank and asks for the OTP you just received to \"cancel a suspicious transaction.\" What should you do?",
    options: [
      "Share the OTP so the transaction gets cancelled",
      "Never share the OTP — banks never ask for it over a call",
      "Share it only if they know your name",
      "Ask them to call back later"
    ],
    answer: 1
  },
  {
    scam: "Fake Job Offers",
    q: "A genuine employer offering you a job would:",
    options: [
      "Ask you to pay a \"registration fee\" first",
      "Pay you — never ask you to pay them first",
      "Ask for your Aadhaar over chat before any interview",
      "Promise very high pay for very little work"
    ],
    answer: 1
  },
  {
    scam: "Video/Voice Call Scam",
    q: "You get a video call from what looks and sounds exactly like your cousin, panicking and asking you to transfer ₹20,000 immediately for an emergency. What should you do first?",
    options: [
      "Transfer the money immediately since it's clearly them",
      "Hang up and call your cousin back on their saved number to verify",
      "Ask them to send the request again on WhatsApp",
      "Ignore the call completely"
    ],
    answer: 1
  },
  {
    scam: "Social Media Hacking",
    q: "A friend's WhatsApp urgently asks you for money. What's the best first step?",
    options: [
      "Send the money immediately since it's urgent",
      "Call or video call them to confirm it's really them",
      "Reply asking exactly how much they need",
      "Ignore the message forever"
    ],
    answer: 1
  }
];

let current = 0;
let score = 0;
let answered = false;

function renderQuestion(){
  const item = QUIZ[current];
  document.getElementById('progress-text').textContent = `Question ${current + 1} of ${QUIZ.length}`;
  document.getElementById('progress-fill').style.width = `${(current / QUIZ.length) * 100}%`;
  document.getElementById('scam-tag').textContent = item.scam;
  document.getElementById('question-text').textContent = item.q;

  const optionsEl = document.getElementById('options');
  optionsEl.innerHTML = '';
  answered = false;

  item.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectOption(i, btn));
    optionsEl.appendChild(btn);
  });

  document.getElementById('next-btn').style.display = 'none';
}

function selectOption(i, btn){
  if(answered) return;
  answered = true;
  const item = QUIZ[current];
  const allBtns = document.querySelectorAll('.option-btn');

  allBtns.forEach((b, idx) => {
    b.classList.add('disabled');
    if(idx === item.answer) b.classList.add('correct');
  });

  if(i === item.answer){
    score++;
  } else {
    btn.classList.add('wrong');
  }

  document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion(){
  current++;
  if(current < QUIZ.length){
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult(){
  document.getElementById('quiz-body').style.display = 'none';
  const resultEl = document.getElementById('result');
  resultEl.style.display = 'block';
  document.getElementById('progress-fill').style.width = '100%';
  document.getElementById('progress-text').textContent = 'Complete';

  const pct = Math.round((score / QUIZ.length) * 100);
  document.getElementById('score-text').textContent = `${score} / ${QUIZ.length}`;
  document.getElementById('score-pct').textContent = `${pct}%`;

  let message;
  if(pct >= 80) message = "Sharp — you'd spot most of these scams in real life.";
  else if(pct >= 50) message = "Decent start — a few gaps worth reviewing on the cards.";
  else message = "Worth another pass through the 5 scam cards before you're confident.";
  document.getElementById('score-message').textContent = message;
}

function restartQuiz(){
  current = 0;
  score = 0;
  document.getElementById('result').style.display = 'none';
  document.getElementById('quiz-body').style.display = 'block';
  renderQuestion();
}

document.addEventListener('DOMContentLoaded', () => {
  renderQuestion();
  document.getElementById('next-btn').addEventListener('click', nextQuestion);
  document.getElementById('restart-btn').addEventListener('click', restartQuiz);
});