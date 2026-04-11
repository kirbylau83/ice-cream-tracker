// Profile persistence via localStorage.
// Single source of truth for unlock checks, collection, and aggregate stats.

const STORAGE_KEY = "labubuTyping.profile";

const DEFAULT_PROFILE = {
  userName: "Typer",
  selectedAvatarId: null,
  collectedAvatars: [],
  completedLessons: [],
  lessonStats: {}, // { L1: { wpm, accuracy, attempts } }
  totalWPM: 0,
  accuracy: 0,
  passedQuizCount: 0,
  gameHighScore: 0,
};

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch (err) {
    console.warn("Failed to load profile, using default.", err);
    return { ...DEFAULT_PROFILE };
  }
}

function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

function resetProfile() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...DEFAULT_PROFILE };
}

function isLessonUnlocked(profile, lessonId) {
  const idx = getLessonIndex(lessonId);
  if (idx === -1) return false;
  if (idx === 0) return true;
  const prev = LESSONS[idx - 1];
  return profile.completedLessons.includes(prev.id);
}

function isLessonCompleted(profile, lessonId) {
  return profile.completedLessons.includes(lessonId);
}

// Records a passing quiz result: updates lesson stats, aggregates, and
// unlocks the reward character. Returns the awarded character or null
// if the lesson was already completed (avatar not awarded twice).
function markLessonComplete(profile, lessonId, wpm, accuracy) {
  const lesson = getLesson(lessonId);
  if (!lesson) return null;

  const existing = profile.lessonStats[lessonId];
  const attempts = (existing?.attempts || 0) + 1;
  // Keep the best run.
  const bestWpm = Math.max(existing?.wpm || 0, wpm);
  const bestAcc = Math.max(existing?.accuracy || 0, accuracy);
  profile.lessonStats[lessonId] = { wpm: bestWpm, accuracy: bestAcc, attempts };

  // Aggregate running averages across all passed quizzes.
  const n = profile.passedQuizCount;
  profile.totalWPM = (profile.totalWPM * n + wpm) / (n + 1);
  profile.accuracy = (profile.accuracy * n + accuracy) / (n + 1);
  profile.passedQuizCount = n + 1;

  let awarded = null;
  if (!profile.completedLessons.includes(lessonId)) {
    profile.completedLessons.push(lessonId);
    const char = getCharacter(lesson.rewardCharacterId);
    if (char && !profile.collectedAvatars.includes(char.id)) {
      profile.collectedAvatars.push(char.id);
      awarded = char;
    }
    if (profile.selectedAvatarId == null && awarded) {
      profile.selectedAvatarId = awarded.id;
    }
  }

  saveProfile(profile);
  return awarded;
}

function nextUnlockedLesson(profile) {
  for (const lesson of LESSONS) {
    if (!profile.completedLessons.includes(lesson.id)) return lesson;
  }
  return null; // all done
}

function recordGameScore(profile, score) {
  if (score > profile.gameHighScore) {
    profile.gameHighScore = score;
    saveProfile(profile);
    return true;
  }
  return false;
}
