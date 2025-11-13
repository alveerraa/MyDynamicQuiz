const startBtn = document.getElementById('startBtn');
const quizScreen = document.getElementById('quiz-screen');
const startScreen = document.getElementById('start-screen');
const resultScreen = document.getElementById('result-screen');

const questionEl = document.getElementById('question');
const optionsList = document.getElementById('optionsList');
const timeEl = document.getElementById('time');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const currentQEl = document.getElementById('currentQ');
const totalQEl = document.getElementById('totalQ');
const timerBar = document.getElementById('timer-bar');

let questions = [];
let currentQuestion = 0;
let userAnswers = [];
let questionTimes = [];
let timer, timeLeft = 30;
let questionStartTime = 0;

const allQuestions = {
  general: {
    easy: [
      { question: "Capital of France?", options: ["Paris","Rome","Berlin","Madrid"], answer:0 },
      { question: "2+2=?", options: ["3","4","5","6"], answer:1 },
      { question: "Sun rises from?", options:["West","East","North","South"], answer:1 },
      { question: "5-3=?", options:["1","2","3","4"], answer:1 },
      { question: "Primary color?", options:["Red","Pink","Orange","Brown"], answer:0 }
    ],
    medium: [
      { question: "Largest ocean?", options:["Atlantic","Pacific","Indian","Arctic"], answer:1 },
      { question: "Who wrote Hamlet?", options:["Shakespeare","Dickens","Austen","Tolkien"], answer:0 },
      { question: "H2O is?", options:["Hydrogen","Oxygen","Water","Carbon"], answer:2 },
      { question: "Earth revolves around?", options:["Moon","Mars","Sun","Venus"], answer:2 },
      { question: "Fastest land animal?", options:["Tiger","Cheetah","Lion","Elephant"], answer:1 }
    ],
    hard: [
      { question: "E=mc^2 by?", options:["Newton","Einstein","Tesla","Galileo"], answer:1 },
      { question: "Quantum mechanics founder?", options:["Bohr","Einstein","Maxwell","Planck"], answer:3 },
      { question: "First programmable computer?", options:["ENIAC","UNIVAC","ABC","Analytical Engine"], answer:0 },
      { question: "Speed of light?", options:["3x10^8","1x10^6","5x10^7","2x10^9"], answer:0 },
      { question: "Pi value approx?", options:["3.14","3.41","3.15","3.41"], answer:0 }
    ]
  },
  math: {
    easy: [
      { question:"5x2=?", options:["7","10","12","9"], answer:1 },
      { question:"10-4=?", options:["6","5","7","8"], answer:0 },
      { question:"3+7=?", options:["9","10","11","12"], answer:1 },
      { question:"8/2=?", options:["2","3","4","5"], answer:2 },
      { question:"6-2=?", options:["4","3","5","2"], answer:0 }
    ],
    medium: [
      { question:"√144=?", options:["10","11","12","13"], answer:2 },
      { question:"15% of 200?", options:["25","30","20","35"], answer:1 },
      { question:"LCM of 4 & 6?", options:["12","24","10","6"], answer:0 },
      { question:"7x8=?", options:["54","56","58","60"], answer:1 },
      { question:"25/5=?", options:["4","5","6","7"], answer:1 }
    ],
    hard: [
      { question:"Integral of x dx?", options:["x","x^2/2","2x","1/x"], answer:1 },
      { question:"Derivative of x^2?", options:["x","2x","x^2","2"], answer:1 },
      { question:"Log10 1000?", options:["2","3","4","5"], answer:1 },
      { question:"7^3=?", options:["343","327","337","333"], answer:0 },
      { question:"Sin 90°?", options:["0","1","0.5","-1"], answer:1 }
    ]
  },
  science: {
    easy: [
      { question:"H2O is?", options:["Oxygen","Water","Hydrogen","Salt"], answer:1 },
      { question:"Sun is?", options:["Star","Planet","Moon","Comet"], answer:0 },
      { question:"Boiling point of water?", options:["90°C","100°C","80°C","110°C"], answer:1 },
      { question:"State of water?", options:["Liquid","Gas","Solid","Plasma"], answer:0 },
      { question:"Force unit?", options:["Newton","Watt","Pascal","Joule"], answer:0 }
    ],
    medium: [
      { question:"Planet known as Red Planet?", options:["Mars","Jupiter","Venus","Saturn"], answer:0 },
      { question:"Atomic number of H?", options:["1","2","3","4"], answer:0 },
      { question:"Human heart beats per min?", options:["60-100","80-120","50-70","40-60"], answer:0 },
      { question:"Photosynthesis occurs in?", options:["Chloroplast","Mitochondria","Nucleus","Ribosome"], answer:0 },
      { question:"Speed of sound?", options:["343 m/s","300 m/s","400 m/s","500 m/s"], answer:0 }
    ],
    hard: [
      { question:"Speed of light?", options:["3x10^8","1x10^6","5x10^7","2x10^9"], answer:0 },
      { question:"DNA stands for?", options:["Deoxyribonucleic Acid","Ribonucleic Acid","Protein","Enzyme"], answer:0 },
      { question:"pH of water?", options:["7","6","8","5"], answer:0 },
      { question:"Electron charge?", options:["-1","+1","0","-2"], answer:0 },
      { question:"Newton's 3rd law?", options:["F=ma","Every action=opposite reaction","P=mv","Energy=Work"], answer:1 }
    ]
  }
};

// Start Quiz
startBtn.addEventListener('click', () => {
  const category = document.getElementById('category').value;
  const difficulty = document.getElementById('difficulty').value;
  questions = allQuestions[category][difficulty];
  userAnswers = Array(questions.length).fill(-1);
  questionTimes = Array(questions.length).fill(0);
  startScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  currentQuestion = 0;
  totalQEl.textContent = questions.length;
  showQuestion();
});

// Show Question
function showQuestion(){
  clearInterval(timer);
  timeLeft = 30;
  timeEl.textContent = timeLeft;
  timerBar.style.width = "100%";
  currentQEl.textContent = currentQuestion + 1;
  questionStartTime = Date.now();

  timer = setInterval(()=>{
    timeLeft--;
    timeEl.textContent = timeLeft;
    timerBar.style.width = (timeLeft/30*100)+"%";
    if(timeLeft <=0) nextQuestion();
  },1000);

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsList.innerHTML = '';

  q.options.forEach((opt,idx)=>{
    const btn = document.createElement('button');
    btn.textContent = opt;
    if(userAnswers[currentQuestion] === idx) btn.classList.add('selected');

    btn.onclick = ()=>{
      userAnswers[currentQuestion] = idx;
      Array.from(optionsList.children).forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
    };
    optionsList.appendChild(btn);
  });
}

// Navigation
nextBtn.onclick = nextQuestion;
prevBtn.onclick = prevQuestion;
submitBtn.onclick = showResult;

function nextQuestion(){
  // Record time spent before moving to next
  const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
  questionTimes[currentQuestion] += timeSpent;

  if(currentQuestion < questions.length-1){
    currentQuestion++;
    showQuestion();
  } else showResult();
}

function prevQuestion(){
  if(currentQuestion >0){
    currentQuestion--;
    showQuestion();
  }
}

// Show Result
function showResult(){
  clearInterval(timer);
  const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
  questionTimes[currentQuestion] += timeSpent;

  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');

  let correct=0,incorrect=0,unanswered=0;
  questions.forEach((q,i)=>{
    if(userAnswers[i]===-1) unanswered++;
    else if(userAnswers[i]===q.answer) correct++;
    else incorrect++;
  });

  document.getElementById('totalQuestions').textContent = questions.length;
  document.getElementById('correctAnswers').textContent = correct;
  document.getElementById('incorrectAnswers').textContent = incorrect;
  document.getElementById('unanswered').textContent = unanswered;

  // 🕒 Time Breakdown Section
  const totalTime = questionTimes.reduce((a,b)=>a+b,0);
  const avgTime = (totalTime / questionTimes.length).toFixed(2);
  let timeHTML = `<h3>🕒 Time Analysis</h3><ul style="text-align:left;">`;
  questionTimes.forEach((t,i)=>{
    timeHTML += `<li><strong>Q${i+1}:</strong> ${t}s</li>`;
  });
  timeHTML += `</ul><p><strong>Total Time:</strong> ${totalTime}s</p>`;
  timeHTML += `<p><strong>Average Time per Question:</strong> ${avgTime}s</p>`;

  document.getElementById('result-screen').innerHTML += timeHTML;

  const ctx = document.getElementById('resultChart').getContext('2d');
  new Chart(ctx,{
    type:'doughnut',
    data:{
      labels:['Correct','Incorrect','Unanswered'],
      datasets:[{data:[correct,incorrect,unanswered], backgroundColor:['#28a745','#dc3545','#ffc107']}]
    }
  });
}

// Restart
restartBtn.onclick = ()=>window.location.reload();
