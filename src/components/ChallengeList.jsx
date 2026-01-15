import React from 'react';

const LEVEL_IDS = {
  1: 'html-forest',
  2: 'css-peaks',
  3: 'layout-canyon',
  4: 'js-village',
  5: 'interactivity-ridge'
};

function ChallengeList({ challenges, currentId, completedLevels = [], completedChallenges = [], onSelect, isUnlocked, darkMode }) {
  const groupedChallenges = challenges.reduce((acc, challenge) => {
    const level = challenge.level;
    if (!acc[level]) acc[level] = [];
    acc[level].push(challenge);
    return acc;
  }, {});

  return (
    <div className={`h-full w-64 border-r overflow-y-auto ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="p-4">
        <h2 className="text-lg font-bold mb-4">Challenges</h2>
        {Object.entries(groupedChallenges).map(([level, levelChallenges]) => {
          const levelId = LEVEL_IDS[Number(level)];
          const levelCompleted = completedLevels.includes(levelId);

          return (
            <div key={level} className="mb-6">
              <h3 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                <span>Level {level}</span>
                {levelCompleted && <span className="text-green-500">✓</span>}
              </h3>
              <div className="space-y-2">
                {levelChallenges.map(challenge => {
                  const unlocked = isUnlocked(challenge.id);
                  const completed = completedChallenges.includes(challenge.id);
                  const active = currentId === challenge.id;

                  return (
                    <div
                      key={challenge.id}
                      onClick={() => unlocked && onSelect(challenge.id)}
                      className={`p-3 rounded-lg flex items-center gap-2 transition ${!unlocked ? 'challenge-locked' : 'challenge-unlocked'
                        } ${active
                          ? 'bg-blue-500 text-white'
                          : darkMode
                            ? 'bg-gray-700 hover:bg-gray-600'
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                    >
                      <span className="text-xl">
                        {completed ? '✅' : unlocked ? '🔓' : '🔒'}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">
                          {challenge.id}. {challenge.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ChallengeList;
