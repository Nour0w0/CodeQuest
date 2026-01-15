import React, { useState } from 'react';

function HintPanel({ hints, solutionCode, primaryLanguage, onEnableGuidedMode, darkMode }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [revealedCount, setRevealedCount] = useState(0);

    if (!hints || hints.length === 0) return null;

    // Determine which language to use for solution (fallback logic)
    const getEffectiveLanguage = () => {
        if (primaryLanguage && solutionCode?.[primaryLanguage]) {
            return primaryLanguage;
        }
        // Fallback: first non-empty among html/css/js
        for (const lang of ['html', 'css', 'js']) {
            if (solutionCode?.[lang]?.trim()) {
                return lang;
            }
        }
        return 'html';
    };

    const showNextHint = () => {
        if (revealedCount < hints.length) {
            setRevealedCount(revealedCount + 1);
        }
    };

    const handleEnableGuidedMode = () => {
        if (onEnableGuidedMode && solutionCode) {
            const lang = getEffectiveLanguage();
            const rawSolution = solutionCode[lang] || '';
            // Remove indentation (leading spaces) from each line
            const cleanSolution = rawSolution
                .split('\n')
                .map(line => line.trim())
                .join('\n');
            onEnableGuidedMode(cleanSolution, lang);
        }
    };

    const allHintsUsed = revealedCount >= hints.length;
    const hasSolution = solutionCode && Object.values(solutionCode).some(v => v?.trim());

    return (
        <div
            className={`rounded-lg border transition-all ${darkMode
                ? 'bg-yellow-900/30 border-yellow-700'
                : 'bg-yellow-50 border-yellow-300'
                }`}
        >
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`w-full px-4 py-3 flex items-center justify-between text-left transition ${darkMode
                    ? 'hover:bg-yellow-900/50 text-yellow-200'
                    : 'hover:bg-yellow-100 text-yellow-900'
                    }`}
            >
                <div className="flex items-center gap-2">
                    <span className="text-xl">💡</span>
                    <span className="font-semibold">Need a Hint?</span>
                    {revealedCount > 0 && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${darkMode ? 'bg-yellow-800 text-yellow-200' : 'bg-yellow-200 text-yellow-800'
                            }`}>
                            {revealedCount}/{hints.length} used
                        </span>
                    )}
                </div>
                <span className="text-lg">{isExpanded ? '▼' : '▶'}</span>
            </button>

            {isExpanded && (
                <div className="px-4 pb-4 space-y-3">
                    {revealedCount === 0 ? (
                        <div className="text-center py-2">
                            <p className={`text-sm mb-3 ${darkMode ? 'text-yellow-200' : 'text-yellow-800'}`}>
                                Click below to reveal hints progressively
                            </p>
                            <button
                                onClick={showNextHint}
                                className={`px-4 py-2 rounded-lg font-medium transition ${darkMode
                                    ? 'bg-yellow-700 text-yellow-100 hover:bg-yellow-600'
                                    : 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
                                    }`}
                            >
                                Show First Hint
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-2">
                                {hints.slice(0, revealedCount).map((hint, idx) => (
                                    <div
                                        key={idx}
                                        className={`p-3 rounded-lg border ${darkMode
                                            ? 'bg-yellow-800/30 border-yellow-700/50'
                                            : 'bg-white border-yellow-200'
                                            }`}
                                    >
                                        <div className="flex items-start gap-2">
                                            <span className={`font-bold text-sm ${darkMode ? 'text-yellow-400' : 'text-yellow-700'
                                                }`}>
                                                Hint {idx + 1}:
                                            </span>
                                            <p className={`text-sm flex-1 ${darkMode ? 'text-yellow-100' : 'text-yellow-900'
                                                }`}>
                                                {hint}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {!allHintsUsed ? (
                                <div className="text-center pt-2">
                                    <button
                                        onClick={showNextHint}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition ${darkMode
                                            ? 'bg-yellow-700 text-yellow-100 hover:bg-yellow-600'
                                            : 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
                                            }`}
                                    >
                                        Show Next Hint ({revealedCount}/{hints.length})
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-3 pt-2">
                                    <p className={`text-center text-sm italic ${darkMode ? 'text-yellow-400' : 'text-yellow-700'
                                        }`}>
                                        All hints used. You got this! 💪
                                    </p>

                                    {/* Ultimate Hint: Guided Mode */}
                                    {hasSolution && onEnableGuidedMode && (
                                        <div className={`p-3 rounded-lg border-2 border-dashed ${darkMode ? 'border-purple-500 bg-purple-900/20' : 'border-purple-400 bg-purple-50'}`}>
                                            <p className={`text-sm mb-2 ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>
                                                Still stuck? Practice typing the solution to build muscle memory:
                                            </p>
                                            <button
                                                onClick={handleEnableGuidedMode}
                                                className={`w-full px-4 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2 ${darkMode
                                                    ? 'bg-purple-600 text-white hover:bg-purple-500'
                                                    : 'bg-purple-500 text-white hover:bg-purple-600'
                                                    }`}
                                            >
                                                <span>🔓</span>
                                                <span>Practice the Solution</span>
                                            </button>
                                            <p className={`text-xs mt-2 text-center ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                                                This won't auto-fill your code — it's practice only
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

export default HintPanel;

