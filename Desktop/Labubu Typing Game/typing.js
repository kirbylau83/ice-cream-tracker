// Shared typing engine used by practice drills, timed quiz, and game mode.
// Exposes pure math helpers and a session factory that binds to a DOM element.

function computeWPM(charsTyped, elapsedSec) {
  if (elapsedSec <= 0) return 0;
  return (charsTyped / 5) / (elapsedSec / 60);
}

function computeAccuracy(correctChars, totalTyped) {
  if (totalTyped <= 0) return 100;
  return (correctChars / totalTyped) * 100;
}

// Render the target passage with per-character coloring:
//   typed correctly -> .ok
//   typed wrong     -> .bad
//   pending         -> .pending
//   current cursor  -> .cursor
function renderTarget(targetEl, target, typed) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < target.length; i++) {
    const span = document.createElement("span");
    span.className = "char pending";
    // Use a non-breaking space so spaces render visibly.
    span.textContent = target[i] === " " ? "\u00A0" : target[i];
    if (i < typed.length) {
      span.classList.remove("pending");
      span.classList.add(typed[i] === target[i] ? "ok" : "bad");
    } else if (i === typed.length) {
      span.classList.add("cursor");
    }
    frag.appendChild(span);
  }
  targetEl.textContent = "";
  targetEl.appendChild(frag);
}

// Creates a typing session bound to a target element and passage.
//
// Options:
//   targetEl   - element that renders the passage
//   passage    - string to type
//   timeLimit  - optional seconds; when elapsed, onComplete fires automatically
//   onUpdate   - called with { wpm, accuracy, typed, elapsed, remaining }
//   onComplete - called with { wpm, accuracy, correctChars, totalTyped, elapsed, passedByLength }
//
// Returns { stop, getState }. Attach the returned keyHandler to document keydown
// externally? No — the session installs and removes its own listener.
function createTypingSession({ targetEl, passage, timeLimit, onUpdate, onComplete }) {
  let typed = "";
  let startedAt = null;
  let finished = false;
  let timerInterval = null;

  renderTarget(targetEl, passage, typed);

  function currentStats() {
    const elapsed = startedAt ? (Date.now() - startedAt) / 1000 : 0;
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === passage[i]) correct++;
    }
    const wpm = computeWPM(typed.length, elapsed);
    const accuracy = computeAccuracy(correct, typed.length);
    const remaining = timeLimit ? Math.max(0, timeLimit - elapsed) : null;
    return { elapsed, correct, wpm, accuracy, remaining };
  }

  function emitUpdate() {
    const s = currentStats();
    if (onUpdate) {
      onUpdate({
        wpm: s.wpm,
        accuracy: s.accuracy,
        typed,
        elapsed: s.elapsed,
        remaining: s.remaining,
      });
    }
  }

  function finish(reason) {
    if (finished) return;
    finished = true;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    document.removeEventListener("keydown", onKey);
    const s = currentStats();
    if (onComplete) {
      onComplete({
        wpm: s.wpm,
        accuracy: s.accuracy,
        correctChars: s.correct,
        totalTyped: typed.length,
        elapsed: s.elapsed,
        passedByLength: typed.length >= passage.length,
        reason, // 'completed' | 'timeout' | 'stopped'
      });
    }
  }

  function onKey(e) {
    if (finished) return;
    // Ignore modifier combos and function keys.
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      typed = typed.slice(0, -1);
      renderTarget(targetEl, passage, typed);
      emitUpdate();
      return;
    }

    // Only accept printable single-character keys.
    if (e.key.length !== 1) return;
    e.preventDefault();

    if (!startedAt) {
      startedAt = Date.now();
      if (timeLimit) {
        timerInterval = setInterval(() => {
          const s = currentStats();
          emitUpdate();
          if (s.remaining !== null && s.remaining <= 0) {
            finish("timeout");
          }
        }, 100);
      }
    }

    typed += e.key;
    renderTarget(targetEl, passage, typed);
    emitUpdate();

    if (typed.length >= passage.length) {
      finish("completed");
    }
  }

  document.addEventListener("keydown", onKey);

  return {
    stop: () => finish("stopped"),
    getState: currentStats,
  };
}
