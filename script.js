/* ============================================
   VALENTINE'S DAY WEBSITE - SCRIPTS
   ============================================ */

// ---------- State ----------
let currentPage = 1;

// ---------- Floating Hearts Background ----------
function createFloatingHearts() {
  const container = document.getElementById('heartsBg');
  const hearts = ['❤', '💕', '💗', '💖', '♥', '💘'];

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.2 + 0.5) + 'rem';
    heart.style.animationDuration = (Math.random() * 8 + 6) + 's';
    heart.style.animationDelay = (Math.random() * 10) + 's';

    container.appendChild(heart);
  }
}

// ---------- Page Navigation ----------
function goToPage(pageNum) {
  if (pageNum === currentPage) return;

  const pages = document.querySelectorAll('.page');
  const dots = document.querySelectorAll('.dot');

  // Deactivate current page
  pages.forEach(p => p.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  // Activate target page
  const target = document.getElementById('page' + pageNum);
  if (target) {
    target.classList.add('active');
    dots[pageNum - 1].classList.add('active');
    currentPage = pageNum;

    // Re-trigger animations for page 3 cards
    if (pageNum === 3) {
      resetPage3Animations();
    }
  }
}

function resetPage3Animations() {
  // Reset quiz scroll to top
  const page3 = document.getElementById('page3');
  if (page3) page3.scrollTop = 0;
}

// ---------- Quiz Logic ----------
let quizAnswers = {};
const totalQuestions = 5;

function selectAnswer(btn) {
  const card = btn.closest('.quiz-card');
  const questionNum = card.dataset.question;
  const isCorrect = btn.dataset.correct === 'true';
  const allOpts = card.querySelectorAll('.quiz-opt');

  if (isCorrect) {
    // Clear any previous wrong selections
    allOpts.forEach(opt => {
      opt.classList.remove('selected-wrong');
      opt.classList.add('disabled');
    });
    btn.classList.remove('disabled');
    btn.classList.add('selected-correct');
    card.classList.remove('wrong');
    card.classList.add('correct');
    quizAnswers[questionNum] = true;
    checkQuizComplete();
  } else {
    // Highlight wrong, allow retry
    btn.classList.add('selected-wrong');
    // Shake the card briefly
    card.classList.add('wrong');
    setTimeout(() => {
      btn.classList.remove('selected-wrong');
      card.classList.remove('wrong');
    }, 800);
  }
}

function checkQuizComplete() {
  const answered = Object.keys(quizAnswers).length;
  if (answered < totalQuestions) return;

  const correctCount = Object.values(quizAnswers).filter(v => v).length;
  const scoreEl = document.getElementById('quizScore');
  scoreEl.textContent = `You got ${correctCount} out of ${totalQuestions}! ` + (correctCount === totalQuestions ? '🎉' : '💖');
  scoreEl.classList.add('visible');

  if (correctCount === totalQuestions) {
    unlockEnvelope();
  }
}

function unlockEnvelope() {
  const lock = document.getElementById('mysteryLock');
  const unlocked = document.getElementById('mysteryUnlocked');
  const openEnv = document.getElementById('mysteryOpenEnvelope');
  const gift = document.getElementById('mysteryGift');

  lock.classList.add('hidden');
  unlocked.classList.add('visible');

  openEnv.addEventListener('click', () => {
    openEnv.classList.add('hidden');
    gift.classList.add('visible');
  });

  // Scroll envelope into view
  setTimeout(() => {
    document.getElementById('mysteryEnvelope').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 300);
}

// ---------- Valentine Answer ----------
function answerValentine(answer) {
  const response = document.getElementById('valentineResponse');
  const responseText = document.getElementById('responseText');

  responseText.textContent = 'Yay!! 🥰';

  if (answer === 'yes') {
    showHeartShower(40);
  } else {
    showHeartShower(100);
  }

  response.classList.add('visible');
}

// ---------- Heart Shower ----------
function showHeartShower(count) {
  const container = document.getElementById('heartShower');
  container.innerHTML = '';
  const hearts = ['❤️', '💖', '💕', '💗', '💘', '💝', '💓', '💞', '🩷', '♥️'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.classList.add('shower-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
    heart.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
    heart.style.animationDelay = (Math.random() * 2) + 's';
    container.appendChild(heart);
  }

  // Clean up after animation
  setTimeout(() => {
    container.innerHTML = '';
  }, 5000);
}

// ---------- Swipe Gesture Support ----------
function setupSwipeGestures() {
  let touchStartY = 0;
  let touchEndY = 0;
  const minSwipeDistance = 60;

  document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchStartY - touchEndY;

    if (Math.abs(diff) < minSwipeDistance) return;

    // Check if current page has scrollable content
    const activePage = document.getElementById('page' + currentPage);
    if (activePage) {
      const isScrollable = activePage.scrollHeight > activePage.clientHeight + 5;
      if (isScrollable) {
        const atTop = activePage.scrollTop <= 5;
        const atBottom = activePage.scrollTop + activePage.clientHeight >= activePage.scrollHeight - 5;

        // Swiping up (next page) — only navigate if at bottom
        if (diff > 0 && !atBottom) return;
        // Swiping down (prev page) — only navigate if at top
        if (diff < 0 && !atTop) return;
      }
    }

    if (diff > 0 && currentPage < 3) {
      // Swipe up → next page
      goToPage(currentPage + 1);
    } else if (diff < 0 && currentPage > 1) {
      // Swipe down → previous page
      goToPage(currentPage - 1);
    }
  }
}

// ---------- Mouse Wheel Navigation (Desktop) ----------
function setupWheelNavigation() {
  let isScrolling = false;

  document.addEventListener('wheel', (e) => {
    if (isScrolling) return;

    // Check if current page has scrollable content
    const activePage = document.getElementById('page' + currentPage);
    if (activePage) {
      const isScrollable = activePage.scrollHeight > activePage.clientHeight + 5;
      if (isScrollable) {
        const atTop = activePage.scrollTop <= 5;
        const atBottom = activePage.scrollTop + activePage.clientHeight >= activePage.scrollHeight - 5;

        // Scrolling down — only navigate if at bottom
        if (e.deltaY > 0 && !atBottom) return;
        // Scrolling up — only navigate if at top
        if (e.deltaY < 0 && !atTop) return;
      }
    }

    isScrolling = true;

    if (e.deltaY > 0 && currentPage < 3) {
      goToPage(currentPage + 1);
    } else if (e.deltaY < 0 && currentPage > 1) {
      goToPage(currentPage - 1);
    }

    setTimeout(() => {
      isScrolling = false;
    }, 800);
  }, { passive: true });
}

// ---------- Keyboard Navigation ----------
function setupKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      if (currentPage < 3) goToPage(currentPage + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      if (currentPage > 1) goToPage(currentPage - 1);
    }
  });
}

// ---------- Initialize ----------
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  setupSwipeGestures();
  setupWheelNavigation();
  setupKeyboardNav();
});
