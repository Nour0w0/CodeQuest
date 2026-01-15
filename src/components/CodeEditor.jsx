import React, { useRef, useEffect, useState } from 'react';

function CodeEditor({ code, activeTab, onTabChange, onChange, darkMode, ghostText, onExitGuidedMode }) {
  const textareaRef = useRef(null);

  const [typedCode, setTypedCode] = useState('');

  const isGuidedMode = !!ghostText;

  const tabs = [
    { id: 'html', label: 'HTML', icon: '🌐' },
    { id: 'css', label: 'CSS', icon: '🎨' },
    { id: 'js', label: 'JavaScript', icon: '⚡' }
  ];

  // Reset typed code when ghost text changes
  useEffect(() => {
    if (ghostText) {
      setTypedCode('');
    }
  }, [ghostText]);



  // Handle typing in guided mode
  const handleGuidedInput = (e) => {
    setTypedCode(e.target.value);
  };

  // Render ghost text with visibility logic
  const renderGhostText = () => {
    if (!ghostText) return null;

    return ghostText.split('').map((char, index) => {
      const userChar = typedCode[index];
      const isTyped = index < typedCode.length;
      const isCorrect = userChar === char;
      const isError = isTyped && !isCorrect;

      // Ghost char visibility: invisible if correctly typed
      const visibility = isTyped && isCorrect ? 'opacity-0' : '';
      const textColor = isError
        ? (darkMode ? 'text-red-400' : 'text-red-500')
        : (darkMode ? 'text-gray-500' : 'text-gray-400');

      return (
        <span key={index} className={`${visibility} ${textColor}`}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      );
    });
  };

  // Common font styles for perfect alignment
  const fontStyles = {
    fontFamily: "'Consolas', 'Monaco', 'Menlo', 'Courier New', monospace",
    fontSize: '14px',
    lineHeight: '1.6',
    letterSpacing: '0',
    tabSize: 2,
  };

  // Check if practice is complete
  const isComplete = isGuidedMode && typedCode === ghostText;

  return (
    <div className={`flex-1 flex flex-col rounded-lg shadow-lg overflow-hidden min-w-0 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Tabs */}
      <div className={`flex border-b flex-shrink-0 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => !isGuidedMode && onTabChange(tab.id)}
            disabled={isGuidedMode}
            className={`px-6 py-2.5 font-medium transition ${activeTab === tab.id
              ? darkMode
                ? 'bg-gray-700 text-white border-b-2 border-blue-500'
                : 'bg-gray-100 text-blue-600 border-b-2 border-blue-500'
              : darkMode
                ? 'text-gray-400 hover:bg-gray-700'
                : 'text-gray-600 hover:bg-gray-50'
              } ${isGuidedMode ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}

        {/* Guided Mode indicator & exit button */}
        {isGuidedMode && (
          <div className="ml-auto flex items-center gap-2 px-3">
            <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-700'}`}>
              ✨ Guided Mode
            </span>
            <button
              onClick={onExitGuidedMode}
              className={`text-xs px-2 py-1 rounded transition ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              ✕ Exit
            </button>
          </div>
        )}
      </div>

      {/* Code Area */}
      {isGuidedMode ? (
        <div className="flex-1 relative overflow-auto">
          <div className="relative min-h-full min-w-full inline-block">
            {/* Ghost text layer (background) */}
            <pre
              className={`relative p-4 m-0 whitespace-pre-wrap pointer-events-none ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
              style={fontStyles}
              aria-hidden="true"
            >
              {renderGhostText()}
            </pre>

            {/* User input layer (foreground) */}
            <textarea
              ref={textareaRef}
              value={typedCode}
              onChange={handleGuidedInput}
              className={`absolute inset-0 w-full h-full p-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-inset bg-transparent ${darkMode
                ? 'text-gray-100 caret-white'
                : 'text-gray-900 caret-black'
                }`}
              style={{
                ...fontStyles,
                caretColor: darkMode ? '#fff' : '#000',
              }}
              spellCheck="false"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              disabled={isComplete}
            />
          </div>

          {/* Completion overlay */}
          {isComplete && (
            <div className={`absolute bottom-4 left-4 right-4 p-4 rounded-lg text-center ${darkMode ? 'bg-green-900/95' : 'bg-green-50/95'} shadow-lg`}>
              <p className={`text-lg font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                🎉 Great job! You typed it correctly!
              </p>
              <button
                onClick={onExitGuidedMode}
                className={`mt-2 px-4 py-2 rounded-lg font-medium transition ${darkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-500 text-white hover:bg-green-600'}`}
              >
                Return to Editor
              </button>
            </div>
          )}
        </div>
      ) : (
        <textarea
          value={code[activeTab]}
          onChange={(e) => onChange(activeTab, e.target.value)}
          className={`flex-1 p-4 code-editor resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset min-h-0 ${darkMode
            ? 'bg-gray-900 text-gray-100'
            : 'bg-gray-50 text-gray-900'
            }`}
          style={fontStyles}
          placeholder={`Write your ${activeTab.toUpperCase()} code here...`}
          spellCheck="false"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
      )}
    </div>
  );
}

export default CodeEditor;

