// Global variables
let allQuestions = [];
let activeQuiz = [];
let currentQ = 0;
let score = 0;
let totalQ = 0;
let username = "";
let currentTestType = "";

// Feedback messages
const correctFeedback = ["bahut padh rahe ho", "tukka sahi laga", "sahi jwab!", "Wow, cloud genius! ☁️", "Priya proud!"];
const incorrectFeedback = ["glat tukka", "tukka mt marr", "jao padh ke aao", "Study more, Priya! 🤔", "Fog!"];

// Initialize app - WAIT FOR DOM TO BE READY
function initializeApp() {
  console.log("🚀 Initializing app...");
  
  // Check if assignmentQuestions exists
  if (typeof assignmentQuestions === 'undefined') {
    console.error("❌ assignmentQuestions not found! Make sure assignments.js is loaded.");
    alert("Error: Assignment questions file not loaded properly!");
    return;
  }
  
  const allQuestionsData = [
    ...(typeof week1Questions !== 'undefined' ? week1Questions : []),
    ...(typeof week2Questions !== 'undefined' ? week2Questions : []),
    ...(typeof week3Questions !== 'undefined' ? week3Questions : []),
    ...(typeof week4Questions !== 'undefined' ? week4Questions : []),
    ...(typeof week5Questions !== 'undefined' ? week5Questions : []),
    ...(typeof week6Questions !== 'undefined' ? week6Questions : []),
    ...(typeof week7Questions !== 'undefined' ? week7Questions : []),
    ...(typeof week8Questions !== 'undefined' ? week8Questions : []),
    ...(typeof week9Questions !== 'undefined' ? week9Questions : []),
    ...(typeof week10Questions !== 'undefined' ? week10Questions : []),
    ...(typeof week11Questions !== 'undefined' ? week11Questions : []),
    ...(typeof week12Questions !== 'undefined' ? week12Questions : []),
    ...assignmentQuestions
  ];
  
  allQuestions = allQuestionsData;
  console.log(`✅ Loaded ${allQuestions.length} total questions!`);
  console.log(`📝 Assignment questions: ${assignmentQuestions.length}`);
  
  // Setup all components
  generateWeekButtons();
  setupCombinedTestButtons();
  setupAssignmentButton(); // NEW: Separate function for assignment button
  setupBossMode();
  setupUsernameScreen();
  setupQuizButtons();
  setupLeaderboardButtons();
  
  console.log("✅ App initialized successfully!");
}

function setupQuizButtons() {
  const nextBtn = document.getElementById("next-btn");
  const exitBtn = document.getElementById("exit-quiz-btn");
  const tryAgainBtn = document.getElementById("try-again-btn");
  const backToMenuBtn = document.getElementById("back-to-menu-btn");
  
  if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
  if (tryAgainBtn) tryAgainBtn.addEventListener('click', resetQuiz);
  if (backToMenuBtn) backToMenuBtn.addEventListener('click', resetQuiz);
  
  // Exit button with error handling
  if (exitBtn) {
    exitBtn.addEventListener('click', exitQuiz);
    console.log("✅ Exit button listener attached");
  } else {
    console.error("❌ Exit button not found in DOM!");
  }
}

function setupLeaderboardButtons() {
  const showLeaderboardBtn = document.getElementById("show-leaderboard-btn");
  const viewLeaderboardBtn = document.getElementById("view-leaderboard-btn");
  const backFromLeaderboardBtn = document.getElementById("back-from-leaderboard-btn");
  const clearLeaderboardBtn = document.getElementById("clear-leaderboard-btn");
  
  if (showLeaderboardBtn) showLeaderboardBtn.addEventListener('click', showLeaderboard);
  if (viewLeaderboardBtn) viewLeaderboardBtn.addEventListener('click', showLeaderboard);
  if (backFromLeaderboardBtn) backFromLeaderboardBtn.addEventListener('click', () => showScreen(document.getElementById("start-screen")));
  if (clearLeaderboardBtn) clearLeaderboardBtn.addEventListener('click', clearLeaderboard);
}

function setupAssignmentButton() {
  const assignmentBtn = document.getElementById("assignment-practice-btn");
  
  if (assignmentBtn) {
    assignmentBtn.addEventListener('click', () => {
      console.log("📝 Assignment button clicked!");
      selectQuiz('assignment');
    });
    console.log("✅ Assignment button listener attached");
  } else {
    console.error("❌ Assignment button not found! Check HTML for id='assignment-practice-btn'");
  }
}

function setupUsernameScreen() {
  const usernameInput = document.getElementById("username-input");
  const startQuizBtn = document.getElementById("start-quiz-btn");
  
  if (!usernameInput || !startQuizBtn) {
    console.error("❌ Username screen elements not found!");
    return;
  }
  
  startQuizBtn.addEventListener('click', () => {
    const inputValue = usernameInput.value.trim();
    if (inputValue === "") {
      alert("Please enter your name!");
      return;
    }
    username = inputValue;
    document.getElementById("display-username").textContent = username;
    showScreen(document.getElementById("start-screen"));
  });
  
  usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startQuizBtn.click();
  });
}

function generateWeekButtons() {
  const weekBtns = document.getElementById("week-btns");
  if (!weekBtns) return;
  
  weekBtns.innerHTML = '';
  for (let w = 1; w <= 12; w++) {
    const btn = document.createElement('button');
    btn.className = "week-btn";
    btn.textContent = `Week ${w}`;
    btn.addEventListener('click', () => selectQuiz('week', w));
    weekBtns.appendChild(btn);
  }
}

function setupCombinedTestButtons() {
  document.querySelectorAll(".combined-btn[data-type]").forEach(btn => {
    btn.addEventListener('click', function() {
      const type = this.dataset.type;
      if (type === "mid") selectQuiz('mid');
      else if (type === "final") selectQuiz('final');
      else selectQuiz('all');
    });
  });
}

function selectQuiz(type, weekNum) {
  console.log(`🎯 Selecting quiz type: ${type}`);
  
  if (type === 'week') {
    activeQuiz = allQuestions.filter(q => q.week === weekNum);
    currentTestType = `Week ${weekNum}`;
  } else if (type === 'mid') {
    activeQuiz = allQuestions.filter(q => typeof q.week === 'number' && q.week >= 1 && q.week <= 6);
    activeQuiz = shuffleArray(activeQuiz);
    currentTestType = "Mid-Term (Weeks 1-6)";
  } else if (type === 'final') {
    activeQuiz = allQuestions.filter(q => typeof q.week === 'number' && q.week >= 7 && q.week <= 12);
    activeQuiz = shuffleArray(activeQuiz);
    currentTestType = "Finals (Weeks 7-12)";
  } else if (type === 'assignment') {
    
    // --- THIS IS THE FIX ---
    // Was: q.week === "Assignment"
    // Now: q.week === "assignment" (lowercase)
    activeQuiz = allQuestions.filter(q => q.week === "assignment");
    // --- END OF FIX ---

    activeQuiz = shuffleArray(activeQuiz);
    currentTestType = "Assignment Practice";
    console.log(`📝 Loaded ${activeQuiz.length} assignment questions`);
  } else {
    activeQuiz = [...allQuestions];
    activeQuiz = shuffleArray(activeQuiz);
    currentTestType = "Full Test (All Weeks)";
  }
  
  if (activeQuiz.length === 0) {
    alert(`No questions found for ${type}! 😅\nPlease check if questions are loaded properly.`);
    console.error(`❌ No questions found for type: ${type}`);
    return;
  }
  
  if (type === 'week') {
    activeQuiz = shuffleArray(activeQuiz);
  }
  
  totalQ = activeQuiz.length;
  currentQ = 0;
  score = 0;
  
  showScreen(document.getElementById("quiz-screen"));
  renderQuestion();
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function showScreen(screen) {
  const usernameScreen = document.getElementById("username-screen");
  const startScreen = document.getElementById("start-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const finalScoreScreen = document.getElementById("final-score-screen");
  const leaderboardScreen = document.getElementById("leaderboard-screen");
  
  [usernameScreen, startScreen, quizScreen, finalScoreScreen, leaderboardScreen].forEach(s => {
    if (s) s.classList.add('hidden');
  });
  
  if (screen) screen.classList.remove('hidden');
}

function renderQuestion() {
  const qObj = activeQuiz[currentQ];
  
  document.getElementById("progressbar").textContent = `Question ${currentQ + 1} / ${totalQ}`;
  document.getElementById("scorebar").textContent = `Score: ${score} / ${currentQ > 0 ? currentQ : totalQ}`;
  document.getElementById("question").textContent = qObj.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("next-btn").classList.add("hidden");
  
  const explanationBox = document.getElementById("explanation-box");
  if (explanationBox) {
    explanationBox.classList.add("hidden");
  }
  
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  
  qObj.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = "opt-btn";
    btn.textContent = opt;
    btn.addEventListener('click', () => checkAnswer(btn, idx, qObj.correctAnswerIndex, qObj));
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, idx, correctIdx, qObj) {
  const allBtns = document.querySelectorAll(".opt-btn");
  
  allBtns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctIdx) {
      btn.classList.add("correct");
    }
  });
  
  const feedbackEl = document.getElementById("feedback");
  
  if (idx === correctIdx) {
    selectedBtn.classList.add("correct");
    score++;
    feedbackEl.textContent = "✅ " + correctFeedback[Math.floor(Math.random() * correctFeedback.length)];
    feedbackEl.style.color = "#10b981";
  } else {
    selectedBtn.classList.add("incorrect");
    feedbackEl.textContent = "❌ " + incorrectFeedback[Math.floor(Math.random() * incorrectFeedback.length)];
    feedbackEl.style.color = "#ef4444";
  }
  
  document.getElementById("scorebar").textContent = `Score: ${score} / ${currentQ + 1}`;
  
  showExplanation(qObj, idx === correctIdx);
  
  document.getElementById("next-btn").classList.remove("hidden");
}

function showExplanation(qObj, isCorrect) {
  const explanationBox = document.getElementById("explanation-box");
  if (!explanationBox) return;
  
  if (qObj.explanation && qObj.explanation.trim() !== "") {
    const explanationText = document.getElementById("explanation-text");
    const correctAnswer = document.getElementById("correct-answer");
    
    if (correctAnswer) {
      correctAnswer.textContent = `Correct Answer: ${qObj.options[qObj.correctAnswerIndex]}`;
    }
    
    if (explanationText) {
      explanationText.textContent = qObj.explanation;
    }
    
    explanationBox.classList.remove("hidden");
  } else {
    const explanationText = document.getElementById("explanation-text");
    const correctAnswer = document.getElementById("correct-answer");
    
    if (correctAnswer) {
      correctAnswer.textContent = `Correct Answer: ${qObj.options[qObj.correctAnswerIndex]}`;
    }
    
    if (explanationText) {
      explanationText.textContent = "No explanation available for this question.";
    }
    
    explanationBox.classList.remove("hidden");
  }
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= totalQ) {
    showFinalScore();
  } else {
    renderQuestion();
  }
}

function exitQuiz() {
  console.log("🚪 Exit quiz clicked");
  if (confirm("Are you sure you want to exit the quiz? Your progress will be lost.")) {
    resetQuiz();
  }
}

function showFinalScore() {
  showScreen(document.getElementById("final-score-screen"));
  
  const percent = Math.round((score / totalQ) * 100);
  let msg = '';
  
  if (percent === 100) msg = `🎉 PERFECT! ${username} is a Legend! 🎉`;
  else if (percent >= 90) msg = `INCREDIBLE! ${username} at Professor level! 🌩️`;
  else if (percent >= 75) msg = `Great! ${username} cruising clouds! ☁️`;
  else if (percent >= 60) msg = `Not bad! ${username} saw some rain! 🌧️`;
  else if (percent >= 40) msg = `${username}, practice more... 📚`;
  else msg = `${username}, study time! 🌫️`;
  
  document.getElementById("score-msg").textContent = msg;
  document.getElementById("score-details").textContent = `You scored ${score} out of ${totalQ} (${percent}%)`;
  
  saveToLeaderboard(username, currentTestType, score, totalQ, percent);
}

function saveToLeaderboard(name, test, score, total, percent) {
  const leaderboard = getLeaderboard();
  leaderboard.push({
    name,
    test,
    score,
    total,
    percent,
    date: new Date().toLocaleDateString()
  });
  leaderboard.sort((a, b) => b.percent - a.percent || b.score - a.score);
  localStorage.setItem('nptelLeaderboard', JSON.stringify(leaderboard.slice(0, 10)));
}

function getLeaderboard() {
  const data = localStorage.getItem('nptelLeaderboard');
  return data ? JSON.parse(data) : [];
}

function showLeaderboard() {
  showScreen(document.getElementById("leaderboard-screen"));
  const leaderboard = getLeaderboard();
  const container = document.getElementById('leaderboard-content');
  
  if (leaderboard.length === 0) {
    container.innerHTML = '<p class="leaderboard-empty">No scores yet! Be the first! 🚀</p>';
    return;
  }
  
  let html = '<div class="leaderboard-list">';
  leaderboard.forEach((entry, index) => {
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
    html += `
      <div class="leaderboard-item">
        <div class="leaderboard-rank">${medal}</div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${entry.name}</div>
          <div class="leaderboard-test">${entry.test} • ${entry.date}</div>
        </div>
        <div class="leaderboard-score">${entry.score}/${entry.total} (${entry.percent}%)</div>
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;
}

function clearLeaderboard() {
  if (confirm("Are you sure you want to clear the leaderboard?")) {
    localStorage.removeItem('nptelLeaderboard');
    showLeaderboard();
  }
}

function resetQuiz() {
  currentQ = 0;
  score = 0;
  activeQuiz = [];
  showScreen(document.getElementById("start-screen"));
}

function setupBossMode() {
  const bossBtn = document.getElementById("boss-btn");
  const bossScreen = document.getElementById("boss-screen");
  
  if (bossBtn) {
    bossBtn.addEventListener('click', () => {
      if (bossScreen) bossScreen.classList.toggle('hidden');
    });
  }
  
  if (bossScreen) {
    bossScreen.addEventListener('click', (e) => {
      if (e.target === bossScreen) {
        bossScreen.classList.add('hidden');
      }
    });
  }
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}