
const STORAGE_KEY = 'codequest_progress';

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
}

export function loadProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load progress:', error);
    return null;
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear progress:', error);
  }
}

// New: Persistent code storage per challenge
const CODE_STORAGE_KEY = 'codequest_saved_code';

export function saveChallengeCode(challengeId, code) {
  try {
    const allCode = loadAllChallengeCode();
    allCode[challengeId] = {
      html: code.html || '',
      css: code.css || '',
      js: code.js || '',
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(CODE_STORAGE_KEY, JSON.stringify(allCode));
  } catch (error) {
    console.error('Failed to save challenge code:', error);
  }
}

export function loadChallengeCode(challengeId) {
  try {
    const allCode = loadAllChallengeCode();
    return allCode[challengeId] || null;
  } catch (error) {
    console.error('Failed to load challenge code:', error);
    return null;
  }
}

export function loadAllChallengeCode() {
  try {
    const data = localStorage.getItem(CODE_STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Failed to load all challenge code:', error);
    return {};
  }
}

export function clearChallengeCode(challengeId) {
  try {
    const allCode = loadAllChallengeCode();
    delete allCode[challengeId];
    localStorage.setItem(CODE_STORAGE_KEY, JSON.stringify(allCode));
  } catch (error) {
    console.error('Failed to clear challenge code:', error);
  }
}
