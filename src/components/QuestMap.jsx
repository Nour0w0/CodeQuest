import React from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/UserProgressContext';

const WORLDS = [
  {
    id: 'html-forest',
    name: 'HTML Forest',
    description: 'Plant the seeds of structure and semantics.',
    xpReward: 50,
    requires: []
  },
  {
    id: 'css-peaks',
    name: 'CSS Peaks',
    description: 'Climb with colors, spacing, and style.',
    xpReward: 60,
    requires: ['html-forest']
  },
  {
    id: 'layout-canyon',
    name: 'Layout Canyon',
    description: 'Navigate flexbox and grid ravines.',
    xpReward: 70,
    requires: ['css-peaks']
  },
  {
    id: 'js-village',
    name: 'JS Village',
    description: 'Meet interactive villagers with events and logic.',
    xpReward: 80,
    requires: ['layout-canyon']
  },
  {
    id: 'interactivity-ridge',
    name: 'Interactivity Ridge',
    description: 'Combine everything into dynamic experiences.',
    xpReward: 90,
    requires: ['js-village']
  }
];

function LevelBadge({ state, darkMode }) {
  const styles = {
    locked: darkMode ? 'bg-gray-700 text-gray-400' : 'bg-slate-200 text-slate-500',
    active: darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700',
    completed: darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700'
  };
  const labels = {
    locked: 'Locked',
    active: 'Active',
    completed: 'Completed'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[state]}`}>
      {labels[state]}
    </span>
  );
}

function QuestMap({ darkMode }) {
  const { completedLevels, xp } = useProgress();

  return (
    <div className={`h-full overflow-y-auto ${darkMode ? 'bg-gray-900' : 'bg-slate-50'}`}>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
        <header className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className={`text-sm uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>World Map</p>
            <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Choose your next quest</h1>
            <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Progress persists automatically.</p>
          </div>
          <div className={`flex items-center gap-3 px-4 py-2 rounded-xl shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-200'} border`}>
            <span className="text-xl">⭐</span>
            <div>
              <p className={`text-xs uppercase ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>Your XP</p>
              <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{xp} XP</p>
            </div>
          </div>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-10">
          {WORLDS.map(world => {
            const isCompleted = completedLevels.includes(world.id);
            const isLocked = world.requires.some(req => !completedLevels.includes(req));
            const state = isCompleted ? 'completed' : isLocked ? 'locked' : 'active';

            const cardStyles = darkMode
              ? state === 'completed'
                ? 'border-green-700 bg-green-900/30'
                : state === 'active'
                  ? 'border-blue-700 bg-gray-800 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/20'
                  : 'border-gray-700 bg-gray-800/50'
              : state === 'completed'
                ? 'border-green-300 bg-green-50/60'
                : state === 'active'
                  ? 'border-blue-200 bg-white hover:-translate-y-1 hover:shadow-lg'
                  : 'border-slate-200 bg-slate-50';

            return (
              <article
                key={world.id}
                className={`relative rounded-2xl border p-5 shadow-sm transition ${cardStyles}`}
              >
                <div className="flex items-center justify-between">
                  <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{world.name}</h2>
                  <LevelBadge state={state} darkMode={darkMode} />
                </div>
                <p className={`text-sm mt-2 min-h-[48px] ${darkMode ? 'text-gray-400' : 'text-slate-600'}`}>{world.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <p className={`text-xs font-semibold ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>XP Reward: {world.xpReward}</p>
                  {state === 'active' ? (
                    <Link
                      to="/challenges"
                      className="px-3 py-2 text-sm bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
                    >
                      Start
                    </Link>
                  ) : (
                    <button
                      disabled
                      className={`px-3 py-2 text-sm rounded-lg border cursor-not-allowed ${darkMode ? 'border-gray-600 text-gray-500 bg-gray-700' : 'border-slate-200 text-slate-400 bg-white'}`}
                    >
                      {state === 'completed' ? 'Done' : 'Locked'}
                    </button>
                  )}
                </div>
                {world.requires.length > 0 && (
                  <p className={`text-[11px] mt-2 ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>
                    Requires: {world.requires.map(id => id.replace('-', ' ')).join(', ')}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default QuestMap;


