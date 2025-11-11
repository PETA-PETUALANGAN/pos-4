const questions = [
  {
    text: "Sebuah kaleng susu memiliki netto 380 gram dan tara 20 gram. Berapakah bruto kaleng susu?",
    choices: [
      {t:'360 g', k:false},
      {t:'380 g', k:false},
      {t:'400 g', k:true},
      {t:'420 g', k:false}
    ],
    hint: "Bruto = Netto + Tara",
    backup: {
      text: "Sebuah kotak sereal memiliki netto 200 g dan tara 15 g. Berapakah bruto kotak sereal?",
      choices:[{t:'210 g', k:false},{t:'215 g', k:true},{t:'220 g', k:false},{t:'225 g', k:false}],
      hint: "Bruto = Netto + Tara"
    }
  },
  {
    text: "Sebuah kaleng susu kental manis memiliki bruto 420 g dan tara 20 g. Berapakah netto?",
    choices: [
      {t:'380 g', k:false},
      {t:'390 g', k:false},
      {t:'400 g', k:true},
      {t:'420 g', k:false}
    ],
    hint: "Netto = Bruto − Tara",
    backup: {
      text: "Sebuah botol madu memiliki bruto 500 g dan tara 30 g. Berapa netto botol madu?",
      choices:[{t:'470 g', k:true},{t:'475 g', k:false},{t:'480 g', k:false},{t:'485 g', k:false}],
      hint: "Netto = Bruto − Tara"
    }
  },
  {
    text: "Sebuah karung gula memiliki bruto 25 kg dan netto 24,5 kg. Berapakah tara?",
    choices: [
      {t:'0,25 kg', k:false},
      {t:'0,5 kg', k:true},
      {t:'1 kg', k:false},
      {t:'2 kg', k:false}
    ],
    hint: "Tara = Bruto − Netto",
    backup: {
      text: "Sebuah karung beras memiliki bruto 15 kg dan netto 14,6 kg. Berapakah tara karung beras?",
      choices:[{t:'0,3 kg', k:false},{t:'0,4 kg', k:true},{t:'0,5 kg', k:false},{t:'0,6 kg', k:false}],
      hint: "Tara = Bruto − Netto"
    }
  }
  // Tambahkan semua soal lainnya sesuai format yang sama
];

const maxLives = 3;
let currentLives = maxLives;
let currentScore = 0;
let currentQuestion = 0;
let hintCount = 10;

const livesContainer = document.getElementById('lives');
const scoreDisplay = document.getElementById('score');
const qNumber = document.getElementById('qNumber');
const questionText = document.getElementById('questionText');
const choicesContainer = document.getElementById('choices');
const btnHint = document.getElementById('btnHint');
const btnNext = document.getElementById('btnNext');
const hintBox = document.getElementById('hintBox');
const hintCountDisplay = document.getElementById('hintCount');
const correctSound = document.getElementById('correctSound');
const wrongSound = document.getElementById('wrongSound');

function renderLives() {
  livesContainer.innerHTML = '❤️'.repeat(currentLives) + '🤍'.repeat(maxLives - currentLives);
}

function showQuestion(index) {
  const q = questions[index];
  questionText.textContent = q.text;
  choicesContainer.innerHTML = '';
  q.choices.forEach(c => {
    const btn = document.createElement('button');
    btn.textContent = c.t;
    btn.className = 'btn btn--choice';
    btn.onclick = () => selectAnswer(c.k);
    choicesContainer.appendChild(btn);
  });
  btnNext.disabled = true;
  hintBox.style.display = 'none';
  qNumber.textContent = `${index + 1} / ${questions.length}`;
}

function selectAnswer(choice) {
  const q = questions[currentQuestion];
  if (choice) {
    currentScore += 10;
    scoreDisplay.textContent = currentScore;
    correctSound.play();
    btnNext.disabled = false;
  } else {
    currentLives--;
    renderLives();
    wrongSound.play();
    if (currentLives <= 0) {
      setTimeout(() => { alert('Game over! Skor akhir: ' + currentScore); resetGame(); }, 100);
      return;
    }
    if (q.backup) {
      questions.splice(currentQuestion + 1, 0, q.backup);
    }
    alert('Jawaban salah! Soal cadangan muncul sebagai hukuman.');
    btnNext.disabled = false;
  }
}

function showHint() {
  if (hintCount > 0) {
    hintCount--;
    hintCountDisplay.textContent = hintCount;
    hintBox.textContent = questions[currentQuestion].hint;
    hintBox.style.display = 'block';
  } else {
    hintBox.textContent = 'Tidak ada hint tersisa.';
    hintBox.style.display = 'block';
  }
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= questions.length) {
    setTimeout(() => { alert('Selamat! Anda menyelesaikan Pos 4. Skor akhir: ' + currentScore); resetGame(); }, 100);
    return;
  }
  showQuestion(currentQuestion);
}

function resetGame() {
  currentLives = maxLives;
  currentScore = 0;
  currentQuestion = 0;
  hintCount = 10;
  renderLives();
  scoreDisplay.textContent = currentScore;
  hintCountDisplay.textContent = hintCount;
  showQuestion(currentQuestion);
}

// Event Listeners
btnHint.addEventListener('click', showHint);
btnNext.addEventListener('click', nextQuestion);

// Inisialisasi
renderLives();
showQuestion(currentQuestion);
