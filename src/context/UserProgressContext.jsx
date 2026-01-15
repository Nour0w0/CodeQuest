import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'codequest_user_progress_v2';

const ProgressContext = createContext(null);

const defaultState = {
  xp: 0,
  completedLevels: [],
  completedChallenges: [],
  masteredTemplates: [],
  lastCompletedLevel: null
};

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch (error) {
    console.error('Failed to load user progress', error);
    return defaultState;
  }
}

function persistToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to persist user progress', error);
  }
}

export function UserProgressProvider({ children }) {
  // Initialize directly from storage to avoid overwriting on first render
  const [state, setState] = useState(() => loadFromStorage());
  const [recentLevelUp, setRecentLevelUp] = useState(null);

  // Persist to storage whenever state changes
  useEffect(() => {
    persistToStorage(state);
  }, [state]);

  const addXP = useCallback((amount = 0) => {
    if (!amount) return;
    setState(prev => ({
      ...prev,
      xp: prev.xp + amount
    }));
  }, []);

  const completeLevel = useCallback((levelId, xpReward = 50) => {
    if (!levelId) return;
    setState(prev => {
      if (prev.completedLevels.includes(levelId)) {
        return prev;
      }
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedLevels: [...prev.completedLevels, levelId],
        lastCompletedLevel: levelId
      };
    });
    setRecentLevelUp({ levelId, xpReward });
  }, []);

  const completeChallenge = useCallback((challengeId, xpReward = 10) => {
    if (!challengeId) return;
    setState(prev => {
      if (prev.completedChallenges.includes(challengeId)) {
        return prev;
      }
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedChallenges: [...prev.completedChallenges, challengeId]
      };
    });
  }, []);

  const markTemplateMastered = useCallback((templateId) => {
    if (!templateId) return;
    setState(prev => {
      const currentMastered = prev.masteredTemplates || [];
      if (currentMastered.includes(templateId)) {
        return prev;
      }
      return {
        ...prev,
        masteredTemplates: [...currentMastered, templateId]
      };
    });
  }, []);

  const dismissLevelUp = useCallback(() => setRecentLevelUp(null), []);

  const value = useMemo(
    () => ({
      xp: state.xp,
      completedLevels: state.completedLevels,
      lastCompletedLevel: state.lastCompletedLevel,
      completedChallenges: state.completedChallenges || [],
      masteredTemplates: state.masteredTemplates || [],
      recentLevelUp,
      addXP,
      completeLevel,
      completeChallenge,
      markTemplateMastered,
      dismissLevelUp
    }),
    [state.xp, state.completedLevels, state.lastCompletedLevel, state.completedChallenges, state.masteredTemplates, recentLevelUp, addXP, completeLevel, completeChallenge, markTemplateMastered, dismissLevelUp]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a UserProgressProvider');
  }
  return ctx;
}


