import React, { useState, useRef, useEffect } from 'react';

function GhostTyping({ code, targetCode, onChange, onComplete, darkMode }) {
    const [startTime, setStartTime] = useState(null);
    const [wpm, setWpm] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const textareaRef = useRef(null);
    const containerRef = useRef(null);
    const ghostRef = useRef(null);

    // Normalize the target code (handle different line endings)
    const normalizedTarget = targetCode.replace(/\r\n/g, '\n');
    const normalizedCode = (code || '').replace(/\r\n/g, '\n');

    // Focus textarea on mount
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.focus();
        }
    }, []);

    // Function to sync scroll positions
    const syncScroll = () => {
        if (textareaRef.current && ghostRef.current) {
            ghostRef.current.scrollTop = textareaRef.current.scrollTop;
            ghostRef.current.scrollLeft = textareaRef.current.scrollLeft;
        }
    };

    // Sync scroll between textarea and ghost layer
    useEffect(() => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const handleScroll = () => {
            requestAnimationFrame(syncScroll);
        };

        textarea.addEventListener('scroll', handleScroll);
        return () => textarea.removeEventListener('scroll', handleScroll);
    }, []);

    // Auto-scroll to keep cursor visible
    useEffect(() => {
        if (textareaRef.current && normalizedCode.length > 0) {
            // Scroll the textarea to keep cursor in view
            const textarea = textareaRef.current;
            const cursorPosition = textarea.selectionStart;

            // Calculate vertical scroll (line-based)
            const lineHeight = parseFloat(getComputedStyle(textarea).lineHeight);
            const lines = normalizedCode.substr(0, cursorPosition).split('\n');
            const currentLine = lines.length - 1;
            const scrollTop = Math.max(0, (currentLine * lineHeight) - (textarea.clientHeight / 2));

            // Calculate horizontal scroll (character-based for current line)
            const currentLineText = lines[currentLine] || '';
            const charWidth = 9.6; // Approximate character width for monospace font at 1rem
            const cursorX = currentLineText.length * charWidth;
            const scrollLeft = Math.max(0, cursorX - (textarea.clientWidth - 50)); // 50px buffer

            // Scroll the textarea and sync ghost
            textarea.scrollTop = scrollTop;
            textarea.scrollLeft = scrollLeft;
            syncScroll();
        }
    }, [normalizedCode]);

    // Check for completion
    useEffect(() => {
        if (normalizedCode === normalizedTarget && normalizedCode.length > 0) {
            if (!isComplete) {
                setIsComplete(true);
                const endTime = Date.now();
                if (startTime) {
                    const timeInMinutes = (endTime - startTime) / 60000;
                    const wordCount = normalizedTarget.split(/\s+/).length;
                    const calculatedWpm = Math.round(wordCount / timeInMinutes);
                    setWpm(calculatedWpm);
                    if (onComplete) {
                        onComplete({ wpm: calculatedWpm, errors: countErrors() });
                    }
                }
            }
        }
    }, [normalizedCode, normalizedTarget]);

    const handleContainerClick = () => {
        if (textareaRef.current) {
            textareaRef.current.focus();
        }
    };

    const handleChange = (e) => {
        const newValue = e.target.value;

        // Start timer on first input
        if (startTime === null && newValue.length > 0) {
            setStartTime(Date.now());
        }

        if (onChange) {
            onChange(newValue);
        }
    };

    // Count errors (characters that don't match)
    const countErrors = () => {
        let errors = 0;
        for (let i = 0; i < normalizedCode.length; i++) {
            if (normalizedCode[i] !== normalizedTarget[i]) {
                errors++;
            }
        }
        return errors;
    };

    // Calculate progress percentage
    const progress = Math.round((normalizedCode.length / normalizedTarget.length) * 100);

    // Render the ghost text layer (background)
    const renderGhostText = () => {
        const chars = normalizedTarget.split('');

        return chars.map((char, index) => {
            const userChar = normalizedCode[index];
            const isTyped = index < normalizedCode.length;
            const isCorrect = userChar === char;
            const isError = isTyped && !isCorrect;

            // Handle special characters for display
            let displayChar = char;

            if (char === '\n') {
                displayChar = '\n';
            } else if (char === '\t') {
                displayChar = '    '; // 4 spaces for tab
            } else if (char === ' ') {
                displayChar = '\u00A0'; // Non-breaking space
            }

            // Ghost text styling:
            // - Correctly typed chars: invisible (opacity 0)
            // - Error chars: remain visible (to highlight the mistake)
            // - Untyped chars: visible in grey
            const visibility = isTyped && isCorrect ? 'opacity-0' : '';
            const textColor = isError
                ? (darkMode ? 'text-red-400' : 'text-red-500')
                : (darkMode ? 'text-gray-500' : 'text-gray-300');

            return (
                <React.Fragment key={index}>
                    <span className={`${visibility} ${textColor}`}>
                        {displayChar}
                    </span>
                </React.Fragment>
            );
        });
    };

    const handleReset = () => {
        setStartTime(null);
        setWpm(0);
        setIsComplete(false);
        if (onChange) {
            onChange('');
        }
        if (textareaRef.current) {
            textareaRef.current.focus();
        }
    };

    // Common font styles for perfect alignment
    const fontStyles = {
        fontFamily: "'Consolas', 'Monaco', 'Menlo', 'Courier New', monospace",
        fontSize: '1rem',
        lineHeight: '1.6',
        letterSpacing: '0',
    };

    return (
        <div className="flex flex-col h-full">
            {/* Progress Bar */}
            <div className={`flex items-center gap-4 p-3 rounded-t-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <div className="flex-1">
                    <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-150"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                    </div>
                </div>
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {Math.min(progress, 100)}%
                </span>
                {isComplete && (
                    <span className={`text-sm font-medium ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                        {wpm} WPM
                    </span>
                )}
                <button
                    onClick={handleReset}
                    className={`px-3 py-1 text-sm rounded transition ${darkMode
                        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                        }`}
                >
                    🔄 Reset
                </button>
            </div>

            {/* Ghost Typing Area - Layered Container */}
            <div
                ref={containerRef}
                onClick={handleContainerClick}
                className={`
                    flex-1 rounded-b-lg cursor-text overflow-auto relative
                    ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}
                    ${isComplete ? 'ring-2 ring-green-500' : ''}
                `}
            >
                {/* Instructions */}
                {normalizedCode.length === 0 && !isComplete && (
                    <div className={`absolute top-2 left-6 text-sm z-10 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        👆 Click here and start typing to match the code...
                    </div>
                )}

                {/* Layer 1: Ghost Text (Background) */}
                <pre
                    ref={ghostRef}
                    className="absolute inset-0 p-6 m-0 whitespace-pre pointer-events-none overflow-auto scrollbar-hide"
                    style={{ ...fontStyles, overflow: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    aria-hidden="true"
                >
                    {renderGhostText()}
                </pre>

                {/* Layer 2: Transparent Textarea (Foreground) */}
                <textarea
                    ref={textareaRef}
                    value={code || ''}
                    onChange={handleChange}
                    className={`
                        absolute inset-0 w-full h-full p-6 m-0 resize-none
                        bg-transparent border-none outline-none
                        whitespace-pre overflow-auto
                        ${darkMode ? 'text-gray-100 caret-white' : 'text-gray-900 caret-black'}
                    `}
                    style={{
                        ...fontStyles,
                        caretColor: darkMode ? '#fff' : '#000',
                    }}
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck="false"
                    disabled={isComplete}
                />

                {/* Completion message */}
                {isComplete && (
                    <div className={`absolute bottom-4 left-4 right-4 p-4 rounded-lg text-center ${darkMode ? 'bg-green-900/90' : 'bg-green-50/95'}`}>
                        <p className={`text-xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                            🎉 Perfect! You completed the code!
                        </p>
                        <p className={`text-sm mt-2 ${darkMode ? 'text-green-300' : 'text-green-700'}`}>
                            Speed: {wpm} WPM • Errors: {countErrors()}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default GhostTyping;
