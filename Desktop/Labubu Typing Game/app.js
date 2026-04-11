// ================================================================
// Labubu Typing — router and view logic
// ================================================================

let profile = loadProfile();
let activeLessonId = null;
let activeDrillIdx = 0;
let activeSession = null; // typing session teardown handle

// ---------- Navigation ----------

function navigateTo(viewId) {
  // Tear down any active typing session so keydown doesn't leak across views.
  if (activeSession) {
    activeSession.stop();
    activeSession = null;
  }
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  if (viewId === "view-landing") renderLanding();
  if (viewId === "view-map")     renderMap();
  if (viewId === "view-game")    renderGame();
}

// ---------- Profile strip ----------

function renderProfileStrip() {
  const strip = document.getElementById("profile-strip");
  const avatarChar = profile.selectedAvatarId
    ? getCharacter(profile.selectedAvatarId)
    : null;
  const emoji = avatarChar ? avatarChar.emoji : "🎀";
  const color = avatarChar ? avatarChar.color : "var(--accent-3)";
  const avgWpm = profile.totalWPM ? Math.round(profile.totalWPM) : 0;
  const avgAcc = profile.accuracy ? Math.round(profile.accuracy) : 0;

  strip.innerHTML = `
    <div class="avatar" style="background:${color}">${emoji}</div>
    <div class="stat-group">
      <div class="stat">WPM <strong>${avgWpm}</strong></div>
      <div class="stat">Acc <strong>${avgAcc}%</strong></div>
      <div class="stat">Collected <strong>${profile.collectedAvatars.length}/15</strong></div>
    </div>
  `;
}

// ---------- Landing ----------

function renderLanding() {
  renderProfileStrip();
  const gameBtn = document.getElementById("btn-play-game");
  const sub = document.getElementById("play-sub");
  const unlocked = profile.completedLessons.length > 0;
  gameBtn.disabled = !unlocked;
  sub.textContent = unlocked
    ? `High score: ${profile.gameHighScore}`
    : "Finish Lesson 1 to unlock";
}

// ---------- Curriculum map ----------

function renderMap() {
  renderProfileStrip();
  document.getElementById("map-progress").textContent =
    `${profile.completedLessons.length} / 15`;

  const grid = document.getElementById("lesson-grid");
  grid.innerHTML = "";

  LESSONS.forEach((lesson, idx) => {
    const card = document.createElement("div");
    card.className = "lesson-card";
    const completed = isLessonCompleted(profile, lesson.id);
    const unlocked = isLessonUnlocked(profile, lesson.id);
    const active = unlocked && !completed;

    if (completed)      card.classList.add("lesson-card--completed");
    else if (active)    card.classList.add("lesson-card--active");
    else if (!unlocked) card.classList.add("lesson-card--locked");
    if (unlocked)       card.classList.add("lesson-card--unlocked");

    let badge = "";
    if (completed) badge = "✅";
    else if (!unlocked) badge = "🔒";

    const char = getCharacter(lesson.rewardCharacterId);
    const stats = profile.lessonStats[lesson.id];
    const thumbHtml = completed && char
      ? `<div class="lesson-card__thumb">
           <div class="mini-char" style="background:${char.color}">${char.emoji}</div>
           <div class="lesson-card__stats">
             ${Math.round(stats?.wpm || 0)} wpm · ${Math.round(stats?.accuracy || 0)}%
           </div>
         </div>`
      : "";

    const startBtn = active
      ? `<button class="lesson-card__start">START</button>`
      : "";

    card.innerHTML = `
      <div class="lesson-card__badge">${badge}</div>
      <div class="lesson-card__num">Lesson ${idx + 1}</div>
      <div class="lesson-card__title">${lesson.title}</div>
      <div class="lesson-card__desc">${lesson.description}</div>
      ${thumbHtml}
      ${startBtn}
    `;

    if (unlocked) {
      card.addEventListener("click", () => openLesson(lesson.id));
    }

    grid.appendChild(card);
  });
}

// ---------- Lesson hub ----------

function openLesson(lessonId) {
  activeLessonId = lessonId;
  activeDrillIdx = 0;
  const lesson = getLesson(lessonId);
  const idx = getLessonIndex(lessonId);
  document.getElementById("lesson-title").textContent =
    `Lesson ${idx + 1}: ${lesson.title}`;
  document.getElementById("lesson-desc").textContent = lesson.description;
  renderKeyboardDiagram(lesson.keysIntroduced);
  switchTab("instruction");
  navigateTo("view-lesson");
}

function switchTab(name) {
  // Tear down any live typing session on tab change.
  if (activeSession) {
    activeSession.stop();
    activeSession = null;
  }
  document.querySelectorAll(".tab").forEach((t) =>
    t.classList.toggle("active", t.dataset.tab === name)
  );
  document.querySelectorAll(".tab-panel").forEach((p) =>
    p.classList.toggle("hidden", p.dataset.panel !== name)
  );
  const steps = { instruction: "1", practice: "2", quiz: "3" };
  document.getElementById("lesson-tab-indicator").textContent =
    `Step ${steps[name]} / 3`;

  if (name === "practice") startPracticeDrill();
  if (name === "quiz")     startQuiz();
}

// Keyboard diagram — 3 rows of standard QWERTY with the lesson's keys highlighted.
function renderKeyboardDiagram(hotKeys) {
  const rows = [
    ["q","w","e","r","t","y","u","i","o","p"],
    ["a","s","d","f","g","h","j","k","l",";"],
    ["z","x","c","v","b","n","m",",",".","/"],
  ];
  const numberRow = ["1","2","3","4","5","6","7","8","9","0"];
  const includesNumber = (hotKeys || []).some((k) => /^[0-9]$/.test(k));
  const includesShift = (hotKeys || []).includes("Shift");

  const hot = new Set((hotKeys || []).map((k) => k.toLowerCase()));
  const container = document.getElementById("keyboard-diagram");
  container.innerHTML = "";

  function makeRow(keys, offsetClass) {
    const row = document.createElement("div");
    row.className = `kb-row ${offsetClass || ""}`;
    keys.forEach((k) => {
      const el = document.createElement("div");
      el.className = "kb-key";
      if (hot.has(k)) el.classList.add("kb-key--hot");
      el.textContent = k;
      row.appendChild(el);
    });
    return row;
  }

  if (includesNumber) container.appendChild(makeRow(numberRow));
  container.appendChild(makeRow(rows[0]));
  container.appendChild(makeRow(rows[1], "kb-row--offset1"));
  container.appendChild(makeRow(rows[2], "kb-row--offset2"));

  if (includesShift) {
    const row = document.createElement("div");
    row.className = "kb-row";
    const shift = document.createElement("div");
    shift.className = "kb-key kb-key--wide kb-key--hot";
    shift.textContent = "⇧ Shift";
    row.appendChild(shift);
    container.appendChild(row);
  }
}

// ---------- Practice ----------

function startPracticeDrill() {
  const lesson = getLesson(activeLessonId);
  const drill = lesson.drills[activeDrillIdx];
  document.getElementById("drill-meta").textContent =
    `Drill ${activeDrillIdx + 1} / ${lesson.drills.length}`;
  document.getElementById("practice-wpm").textContent = "0";
  document.getElementById("practice-acc").textContent = "100%";

  const targetEl = document.getElementById("practice-target");

  activeSession = createTypingSession({
    targetEl,
    passage: drill,
    onUpdate: ({ wpm, accuracy }) => {
      document.getElementById("practice-wpm").textContent = Math.round(wpm);
      document.getElementById("practice-acc").textContent =
        `${Math.round(accuracy)}%`;
    },
    onComplete: () => {
      // Practice has no gate — just wait for user to click Next.
    },
  });
}

function nextPracticeDrill() {
  const lesson = getLesson(activeLessonId);
  if (activeDrillIdx < lesson.drills.length - 1) {
    activeDrillIdx++;
    startPracticeDrill();
  } else {
    switchTab("quiz");
  }
}

// ---------- Quiz ----------

function startQuiz() {
  const lesson = getLesson(activeLessonId);
  document.getElementById("quiz-goal").textContent =
    `${lesson.passingScore.wpm} wpm · ${lesson.passingScore.accuracy}%`;
  document.getElementById("quiz-time").textContent = "60";
  document.getElementById("quiz-wpm").textContent = "0";
  document.getElementById("quiz-acc").textContent = "100%";
  document.getElementById("quiz-result").classList.add("hidden");

  const targetEl = document.getElementById("quiz-target");
  const TIME_LIMIT = 60;

  activeSession = createTypingSession({
    targetEl,
    passage: lesson.quizPassage,
    timeLimit: TIME_LIMIT,
    onUpdate: ({ wpm, accuracy, remaining }) => {
      document.getElementById("quiz-wpm").textContent = Math.round(wpm);
      document.getElementById("quiz-acc").textContent =
        `${Math.round(accuracy)}%`;
      document.getElementById("quiz-time").textContent =
        Math.ceil(remaining ?? TIME_LIMIT);
    },
    onComplete: (result) => {
      finishQuiz(result);
    },
  });
}

function finishQuiz(result) {
  activeSession = null;
  const lesson = getLesson(activeLessonId);
  const wpm = result.wpm;
  const acc = result.accuracy;
  const passed =
    result.passedByLength &&
    wpm >= lesson.passingScore.wpm &&
    acc >= lesson.passingScore.accuracy;

  const resultBox = document.getElementById("quiz-result");
  const msg = document.getElementById("quiz-result-msg");
  resultBox.classList.remove("hidden", "quiz-result--pass", "quiz-result--fail");

  if (passed) {
    resultBox.classList.add("quiz-result--pass");
    msg.innerHTML = `
      🎉 Passed! ${Math.round(wpm)} wpm · ${Math.round(acc)}%
    `;
    const awarded = markLessonComplete(profile, activeLessonId, wpm, acc);
    // Hide the try-again/back buttons on success — unbox takes over.
    document.getElementById("btn-quiz-try-again").classList.add("hidden");
    document.getElementById("btn-quiz-back-practice").classList.add("hidden");
    setTimeout(() => triggerUnbox(awarded || getCharacterForLesson(activeLessonId)), 500);
  } else {
    resultBox.classList.add("quiz-result--fail");
    const why = !result.passedByLength
      ? "ran out of time — finish the whole passage within 60s."
      : `needed ${lesson.passingScore.wpm} wpm and ${lesson.passingScore.accuracy}% accuracy.`;
    msg.innerHTML = `
      So close! ${Math.round(wpm)} wpm · ${Math.round(acc)}% — ${why}
    `;
    document.getElementById("btn-quiz-try-again").classList.remove("hidden");
    document.getElementById("btn-quiz-back-practice").classList.remove("hidden");
  }
}

// ---------- Mystery box unboxing ----------

function triggerUnbox(character) {
  const overlay = document.getElementById("unbox-overlay");
  const stage = document.getElementById("unbox-stage");
  const crate = document.getElementById("unbox-crate");
  const reveal = document.getElementById("unbox-reveal");

  overlay.classList.remove("hidden");
  stage.classList.remove("hidden");
  crate.classList.remove("pop");
  reveal.classList.add("hidden");

  // Re-trigger shake by reinserting the node.
  const newCrate = crate.cloneNode(true);
  crate.parentNode.replaceChild(newCrate, crate);

  setTimeout(() => {
    document.getElementById("unbox-crate").classList.add("pop");
    setTimeout(() => showReveal(character), 500);
  }, 1800); // shake for ~1.8s
}

function showReveal(character) {
  document.getElementById("unbox-stage").classList.add("hidden");
  const reveal = document.getElementById("unbox-reveal");
  reveal.classList.remove("hidden");

  const lesson = getLesson(activeLessonId);
  const lessonNum = getLessonIndex(activeLessonId) + 1;
  document.getElementById("unbox-label").textContent =
    `LABUBU UNLOCKED — Lesson ${lessonNum}: ${lesson.title}`;
  document.getElementById("unbox-name").textContent = character
    ? character.name
    : "";
  document.getElementById("unbox-desc").textContent = character
    ? character.description
    : "";
  const charEl = document.getElementById("unbox-char");
  charEl.innerHTML = "";
  if (character) {
    charEl.style.background = character.color;
    charEl.textContent = character.emoji;
  }
  document.querySelector(".unbox").classList.add("confetti");
}

function closeUnbox() {
  document.getElementById("unbox-overlay").classList.add("hidden");
  document.querySelector(".unbox").classList.remove("confetti");
  navigateTo("view-map");
}

// ---------- Game mode (Falling Letters) ----------

let gameState = null;

function renderGame() {
  renderProfileStrip();
  document.getElementById("game-high").textContent = profile.gameHighScore;
  document.getElementById("game-score").textContent = "0";
  document.getElementById("game-lives").textContent = "3";
  document.getElementById("game-wpm").textContent = "0";
  document.getElementById("game-start-msg").classList.remove("hidden");
  stopGame();
}

function startGame() {
  document.getElementById("game-start-msg").classList.add("hidden");
  const field = document.getElementById("game-field");
  field.querySelectorAll(".falling-letter").forEach((el) => el.remove());

  const LETTERS = "abcdefghijklmnopqrstuvwxyz";
  gameState = {
    score: 0,
    lives: 3,
    charsTyped: 0,
    startedAt: Date.now(),
    letters: [], // { el, char, x, y, speed }
    spawnInterval: null,
    tickInterval: null,
    keyHandler: null,
    running: true,
  };

  const field_h = field.clientHeight;

  function spawnLetter() {
    const char = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    const el = document.createElement("div");
    el.className = "falling-letter";
    el.textContent = char.toUpperCase();
    const w = field.clientWidth - 60;
    const x = Math.random() * w + 10;
    el.style.left = `${x}px`;
    el.style.top = "-40px";
    field.appendChild(el);
    const baseSpeed = 0.6 + Math.random() * 0.6;
    const speedBonus = Math.min(1.2, gameState.score * 0.02);
    gameState.letters.push({ el, char, y: -40, speed: baseSpeed + speedBonus });
  }

  function tick() {
    if (!gameState.running) return;
    for (let i = gameState.letters.length - 1; i >= 0; i--) {
      const L = gameState.letters[i];
      L.y += L.speed;
      L.el.style.top = `${L.y}px`;
      if (L.y >= field_h - 40) {
        L.el.remove();
        gameState.letters.splice(i, 1);
        gameState.lives--;
        document.getElementById("game-lives").textContent = gameState.lives;
        if (gameState.lives <= 0) {
          endGame();
          return;
        }
      }
    }
  }

  gameState.spawnInterval = setInterval(spawnLetter, 1100);
  gameState.tickInterval = setInterval(tick, 30);

  gameState.keyHandler = (e) => {
    if (!gameState.running) return;
    if (e.key.length !== 1) return;
    const key = e.key.toLowerCase();
    // Find the lowest matching letter (furthest along).
    let targetIdx = -1;
    let lowestY = -Infinity;
    for (let i = 0; i < gameState.letters.length; i++) {
      if (gameState.letters[i].char === key && gameState.letters[i].y > lowestY) {
        targetIdx = i;
        lowestY = gameState.letters[i].y;
      }
    }
    if (targetIdx !== -1) {
      gameState.letters[targetIdx].el.remove();
      gameState.letters.splice(targetIdx, 1);
      gameState.score++;
      gameState.charsTyped++;
      document.getElementById("game-score").textContent = gameState.score;
      const elapsed = (Date.now() - gameState.startedAt) / 1000;
      document.getElementById("game-wpm").textContent =
        Math.round(computeWPM(gameState.charsTyped, elapsed));
    }
  };
  document.addEventListener("keydown", gameState.keyHandler);
}

function endGame() {
  if (!gameState) return;
  gameState.running = false;
  clearInterval(gameState.spawnInterval);
  clearInterval(gameState.tickInterval);
  document.removeEventListener("keydown", gameState.keyHandler);

  const improved = recordGameScore(profile, gameState.score);
  document.getElementById("game-high").textContent = profile.gameHighScore;
  const msg = document.getElementById("game-start-msg");
  msg.innerHTML = `
    Game Over — score ${gameState.score}${improved ? " (new high score!)" : ""}<br />
    <button class="primary-btn" id="btn-game-start">Play again</button>
  `;
  msg.classList.remove("hidden");
  document.getElementById("btn-game-start").addEventListener("click", startGame);
  gameState = null;
}

function stopGame() {
  if (gameState) {
    gameState.running = false;
    clearInterval(gameState.spawnInterval);
    clearInterval(gameState.tickInterval);
    document.removeEventListener("keydown", gameState.keyHandler);
    const field = document.getElementById("game-field");
    field.querySelectorAll(".falling-letter").forEach((el) => el.remove());
    gameState = null;
  }
}

// ---------- Wire everything up ----------

document.addEventListener("DOMContentLoaded", () => {
  renderLanding();

  document.getElementById("btn-start-learning").addEventListener("click", () =>
    navigateTo("view-map")
  );
  document.getElementById("btn-play-game").addEventListener("click", () =>
    navigateTo("view-game")
  );
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Reset all progress? This cannot be undone.")) {
      profile = resetProfile();
      renderLanding();
    }
  });

  document.querySelectorAll("[data-nav]").forEach((el) =>
    el.addEventListener("click", () => navigateTo(el.dataset.nav))
  );

  document.querySelectorAll(".tab").forEach((tab) =>
    tab.addEventListener("click", () => switchTab(tab.dataset.tab))
  );

  document.getElementById("btn-go-practice").addEventListener("click", () =>
    switchTab("practice")
  );
  document.getElementById("btn-practice-next").addEventListener("click",
    nextPracticeDrill
  );
  document.getElementById("btn-practice-restart").addEventListener("click",
    startPracticeDrill
  );

  document.getElementById("btn-quiz-restart").addEventListener("click", startQuiz);
  document.getElementById("btn-quiz-try-again").addEventListener("click", startQuiz);
  document.getElementById("btn-quiz-back-practice").addEventListener("click", () =>
    switchTab("practice")
  );

  document.getElementById("btn-unbox-done").addEventListener("click", closeUnbox);

  document.getElementById("btn-game-start").addEventListener("click", startGame);
});
