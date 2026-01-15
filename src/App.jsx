import React, { useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ChallengeList from './components/ChallengeList';
import CodeEditor from './components/CodeEditor';
import LivePreview from './components/LivePreview';

import ProgressBar from './components/ProgressBar';
import CelebrationEffect from './components/CelebrationEffect';
import ValidationFeedback from './components/ValidationFeedback';
import HintPanel from './components/HintPanel';
import CodePlayground from './components/CodePlayground';
import QuestMap from './components/QuestMap';
import LevelUpModal from './components/LevelUpModal';
import LandingPage from './components/LandingPage';
import { challenges } from './data/challenges';
import { saveProgress, loadProgress, saveChallengeCode, loadChallengeCode, clearChallengeCode } from './utils/storage';
import { validateChallenge } from './utils/validation';
import { useProgress } from './context/UserProgressContext';

const LEVEL_IDS = {
  1: 'html-forest',
  2: 'css-peaks',
  3: 'layout-canyon',
  4: 'js-village',
  5: 'interactivity-ridge'
};

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function PlaygroundPage({ darkMode }) {
  return (
    <PageTransition>
      <div className={`h-full overflow-y-auto ${darkMode ? 'bg-gray-900' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-4">
          <div>
            <p className={`text-sm uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Interactive</p>
            <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Code Playground</h1>
            <p className={darkMode ? 'text-gray-400' : 'text-slate-500'}>Edit HTML/CSS on the left, watch the preview update instantly.</p>
          </div>
          <CodePlayground darkMode={darkMode} />
        </div>
      </div>
    </PageTransition>
  );
}

function ChallengeWorkspace({ darkMode }) {
  const [currentChallengeId, setCurrentChallengeId] = useState(1);
  const [code, setCode] = useState({ html: '', css: '', js: '' });
  const [activeTab, setActiveTab] = useState('html');
  const [showCelebration, setShowCelebration] = useState(false);
  const [validationResult, setValidationResult] = useState(null);

  const [ghostText, setGhostText] = useState(null); // Guided mode ghost text

  const { completeLevel, completeChallenge, addXP, completedLevels, completedChallenges } = useProgress();

  const currentChallenge = useMemo(
    () => challenges.find(c => c.id === currentChallengeId),
    [currentChallengeId]
  );

  // Load progress and sync with context
  useEffect(() => {
    const saved = loadProgress();
    if (saved) {
      setCurrentChallengeId(saved.currentId || 1);
    }
  }, []);

  useEffect(() => {
    if (currentChallenge) {
      // Try to load saved code first, fallback to starter code
      const savedCode = loadChallengeCode(currentChallengeId);
      if (savedCode) {
        setCode(savedCode);
      } else {
        setCode({
          html: currentChallenge.starterCode.html || '',
          css: currentChallenge.starterCode.css || '',
          js: currentChallenge.starterCode.js || ''
        });
      }
      setActiveTab(currentChallenge.primaryLanguage || 'html');
    }
  }, [currentChallengeId, currentChallenge]);

  // Save current challenge ID only
  useEffect(() => {
    saveProgress({
      completed: [], // Deprecated, use UserProgressContext instead
      currentId: currentChallengeId
    });
  }, [currentChallengeId]);

  const handleCodeChange = (language, value) => {
    const newCode = { ...code, [language]: value };
    setCode(newCode);

    // Auto-save code with debouncing
    if (handleCodeChange.timeout) {
      clearTimeout(handleCodeChange.timeout);
    }
    handleCodeChange.timeout = setTimeout(() => {
      saveChallengeCode(currentChallengeId, newCode);
    }, 500); // Save 500ms after user stops typing
  };

  const handleCheckSolution = () => {
    if (!currentChallenge) return;
    const result = validateChallenge(currentChallenge, code);

    // Show validation feedback
    setValidationResult(result);
    setTimeout(() => setValidationResult(null), 5000);

    if (result.success) {
      const levelId = LEVEL_IDS[currentChallenge.level];

      // Mark challenge as complete
      completeChallenge(currentChallenge.id, 10);

      // Check if ALL challenges in this level are completed
      // We check if other challenges in this level are already in completedChallenges
      const levelChallenges = challenges.filter(c => c.level === currentChallenge.level);
      const allOthersDone = levelChallenges
        .filter(c => c.id !== currentChallenge.id)
        .every(c => completedChallenges.includes(c.id));

      if (allOthersDone && !completedLevels.includes(levelId)) {
        // Complete level in context (handles XP and level tracking)
        completeLevel(levelId, 80);
      }

      // Show celebration
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);

      // Auto-advance to next challenge
      if (currentChallengeId < challenges.length) {
        setTimeout(() => {
          setCurrentChallengeId(currentChallengeId + 1);
        }, 2000);
      }
    }
  };

  const handleReset = () => {
    if (!currentChallenge) return;
    if (confirm('Reset to starter code? This will clear your saved work for this challenge.')) {
      const starterCode = {
        html: currentChallenge.starterCode.html || '',
        css: currentChallenge.starterCode.css || '',
        js: currentChallenge.starterCode.js || ''
      };
      setCode(starterCode);
      clearChallengeCode(currentChallengeId); // Clear saved code
    }
  };

  const isUnlocked = (challengeId) => {
    if (challengeId === 1) return true;

    // Check if challenge is completed using levelId from context
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return false;

    // Standard linear progression: Unlocked if previous challenge is completed
    const prevChallengeId = challengeId - 1;
    return completedChallenges.includes(prevChallengeId) || completedChallenges.includes(challengeId);
  };

  if (!currentChallenge) return null;

  return (
    <PageTransition>
      <div className="h-full flex overflow-hidden min-h-0">
        <ChallengeList
          challenges={challenges}
          currentId={currentChallengeId}
          completedLevels={completedLevels}
          completedChallenges={completedChallenges}
          onSelect={setCurrentChallengeId}
          isUnlocked={isUnlocked}
          darkMode={darkMode}
        />

        <div className="flex-1 flex flex-col gap-3 overflow-hidden p-3">
          <div className={`p-4 rounded-lg shadow-lg overflow-y-auto max-h-[35vh] ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold mb-1">
                  {currentChallenge.title}
                </h2>
                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {currentChallenge.description}
                </p>
                <div className={`p-3 rounded text-sm ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <h3 className="font-bold mb-1">Instructions:</h3>
                  <ol className="list-decimal list-inside space-y-0.5">
                    {currentChallenge.instructions.map((instruction, idx) => (
                      <li key={idx} className="text-sm">{instruction}</li>
                    ))}
                  </ol>
                </div>

                {/* Hint Panel */}
                <div className="mt-3">
                  <HintPanel
                    key={currentChallenge.id}
                    hints={currentChallenge.hints}
                    solutionCode={currentChallenge.solutionCode}
                    primaryLanguage={currentChallenge.primaryLanguage}
                    onEnableGuidedMode={(solutionString, lang) => {
                      setGhostText(solutionString);
                      setActiveTab(lang);
                    }}
                    darkMode={darkMode}
                  />
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={handleReset}
                  className="px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition text-sm whitespace-nowrap"
                >
                  🔄 Reset
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 flex gap-3 min-h-[40vh] overflow-hidden">
            <CodeEditor
              code={code}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onChange={handleCodeChange}
              darkMode={darkMode}
              ghostText={ghostText}
              onExitGuidedMode={() => setGhostText(null)}
            />
            <LivePreview code={code} darkMode={darkMode} />
          </div>

          <div className="flex justify-center gap-4 flex-shrink-0 pb-2">
            <button
              onClick={handleCheckSolution}
              className="px-8 py-2.5 bg-green-500 text-white rounded-lg font-bold text-base hover:bg-green-600 transition shadow-lg"
            >
              ✓ Check Solution
            </button>
          </div>
        </div>
      </div>


      {showCelebration && <CelebrationEffect />}
      <ValidationFeedback
        result={validationResult}
        onClose={() => setValidationResult(null)}
        darkMode={darkMode}
      />
    </PageTransition>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();
  const { xp, recentLevelUp, dismissLevelUp } = useProgress();

  // Landing page renders full-screen without the app shell
  if (location.pathname === '/') {
    return (
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </AnimatePresence>
    );
  }

  return (
    <div className={`h-screen flex flex-col ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 shadow-lg flex-shrink-0">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto gap-4 flex-wrap">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition">

            <div>
              <h1 className="text-2xl font-bold">CodeQuest</h1>
              <p className="text-xs text-purple-100">Learn by playing quests</p>
            </div>
          </Link>

          <nav className="flex items-center gap-2 bg-white/15 px-2 py-1 rounded-xl">
            {[
              { label: 'Challenges', to: '/challenges' },
              { label: 'Quest Map', to: '/map' },
              { label: 'Playground', to: '/playground' }
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${location.pathname === link.to
                  ? 'bg-white/30 text-white'
                  : 'text-white/80 hover:bg-white/20'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/70">XP</p>
                <p className="text-lg font-bold">{xp}</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden min-h-0">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/challenges" element={<ChallengeWorkspace darkMode={darkMode} />} />
            <Route path="/map" element={<QuestMap darkMode={darkMode} />} />
            <Route path="/playground" element={<PlaygroundPage darkMode={darkMode} />} />
          </Routes>
        </AnimatePresence>
      </main>

      {recentLevelUp && (
        <LevelUpModal
          levelId={recentLevelUp.levelId}
          xpReward={recentLevelUp.xpReward}
          onClose={dismissLevelUp}
        />
      )}
    </div>
  );
}

export default App;
