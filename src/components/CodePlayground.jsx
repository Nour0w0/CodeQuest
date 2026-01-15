import React, { useEffect, useMemo, useState } from 'react';
import Editor from '@monaco-editor/react';
import { PLAYGROUND_TEMPLATES } from '../data/playgroundTemplates';
import { useProgress } from '../context/UserProgressContext';

const magicBoxTemplate = PLAYGROUND_TEMPLATES.find(t => t.id === 'magic-box');
const defaultHtml = magicBoxTemplate ? magicBoxTemplate.html : `<!-- Try editing the HTML -->
<main class="min-h-screen flex items-center justify-center bg-slate-100">
  <section class="bg-white shadow-xl rounded-2xl p-10 max-w-xl text-center space-y-4">
    <h1 class="text-3xl font-bold text-slate-800">Welcome to the Playground</h1>
    <p class="text-slate-600">Type HTML & CSS on the left, see it live on the right.</p>
    <button class="px-4 py-2 rounded-lg bg-indigo-600 text-white shadow hover:bg-indigo-700 transition">Click me</button>
  </section>
</main>`;

const defaultCss = magicBoxTemplate ? magicBoxTemplate.css : `/* Style your preview */
body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
button {
  transition: transform 150ms ease, box-shadow 150ms ease;
}
button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(79, 70, 229, 0.25);
}`;

function buildHtml(html, css) {
  return `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style>${css || ''}</style>
    </head>
    <body>
      ${html || ''}
    </body>
  </html>`;
}



import GhostTyping from './GhostTyping';

function CodePlayground({
  initialHtml = defaultHtml,
  initialCss = defaultCss,
  height = '75vh',
  darkMode = false
}) {
  const { masteredTemplates, markTemplateMastered } = useProgress();
  const [html, setHtml] = useState(initialHtml);
  const [css, setCss] = useState(initialCss);
  const [activeTab, setActiveTab] = useState('html');
  const [srcDoc, setSrcDoc] = useState(() => buildHtml(initialHtml, initialCss));
  const [showTemplates, setShowTemplates] = useState(true);
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceData, setPracticeData] = useState({
    html: { code: '', complete: false },
    css: { code: '', complete: false }
  });
  const currentTemplate = PLAYGROUND_TEMPLATES.find(t => t.html === html && t.css === css);
  const isMastered = currentTemplate ? masteredTemplates.includes(currentTemplate.id) : false;
  // If not a template, purely rely on session completion
  const isSessionComplete = !currentTemplate && practiceData.html.complete && practiceData.css.complete;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(buildHtml(html, css));
    }, 180);
    return () => clearTimeout(timeout);
  }, [html, css]);

  const loadTemplate = (template) => {
    setHtml(template.html);
    setCss(template.css);
  };

  const editorProps = useMemo(
    () => ({
      theme: darkMode ? 'vs-dark' : 'vs-dark',
      options: {
        minimap: { enabled: false },
        fontSize: 14,
        automaticLayout: true,
        scrollBeyondLastLine: false,
        padding: { top: 12 }
      }
    }),
    [darkMode]
  );

  return (
    <div className="flex flex-col lg:flex-row gap-4" style={{ height, minHeight: '500px' }}>
      {/* Template Sidebar */}
      <div className={`flex-shrink-0 rounded-xl shadow-lg overflow-hidden transition-all duration-300 ${showTemplates ? 'w-full lg:w-64' : 'w-12'} flex flex-col ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-100'} border`}>
        <div className={`p-3 border-b flex items-center justify-between ${darkMode ? 'border-gray-700 bg-gray-700' : 'border-slate-200 bg-slate-50'}`}>
          {showTemplates && <h3 className={`font-bold text-sm ${darkMode ? 'text-gray-200' : 'text-slate-700'}`}>Creative Templates</h3>}
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className={`p-1 rounded ${darkMode ? 'hover:bg-gray-600 text-gray-400' : 'hover:bg-slate-200 text-slate-500'}`}
            title={showTemplates ? "Collapse" : "Expand"}
          >
            {showTemplates ? '◀' : '▶'}
          </button>
        </div>

        {showTemplates && (
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {PLAYGROUND_TEMPLATES.map(template => (
              <button
                key={template.id}
                onClick={() => loadTemplate(template)}
                className={`w-full text-left p-3 rounded-lg border border-transparent transition group ${darkMode ? 'hover:bg-gray-700 hover:border-gray-600' : 'hover:bg-indigo-50 hover:border-indigo-100'}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{template.icon}</span>
                  <span className={`font-semibold ${darkMode ? 'text-gray-200 group-hover:text-indigo-400' : 'text-slate-700 group-hover:text-indigo-700'}`}>{template.name}</span>
                </div>
                <p className={`text-xs line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>{template.description}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Editor & Preview Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ minHeight: 0, minWidth: 0 }}>
        {/* Editor Panel */}
        <div className={`flex flex-col rounded-xl shadow-lg overflow-hidden ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-100'} border min-w-0`} style={{ minHeight: '400px' }}>
          <div className={`flex border-b ${darkMode ? 'border-gray-700' : 'border-slate-200'}`}>
            {['html', 'css'].map(tab => {
              // In practice mode, allow switching only if at least one tab is complete
              const canSwitch = !practiceMode || practiceData.html.complete || practiceData.css.complete;
              return (
                <button
                  key={tab}
                  onClick={() => canSwitch && setActiveTab(tab)}
                  disabled={!canSwitch}
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wide transition ${activeTab === tab
                    ? 'text-indigo-500 border-b-2 border-indigo-500'
                    : darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-slate-500 hover:text-slate-700'
                    } ${practiceMode && practiceData[tab].complete ? 'text-green-500 border-green-500' : ''} ${!canSwitch ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                >
                  {tab === 'html' ? 'HTML' : 'CSS'}
                  {practiceMode && practiceData[tab].complete && ' ✓'}
                </button>
              );
            })}

            <div className="ml-auto flex items-center gap-1 px-2">
              <button
                onClick={() => setPracticeMode(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-l transition ${!practiceMode
                  ? darkMode ? 'bg-indigo-600 text-white' : 'bg-indigo-500 text-white'
                  : darkMode ? 'bg-gray-700 text-gray-400 hover:bg-gray-600' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
              >
                ✏️ Editor
              </button>
              <button
                onClick={() => {
                  if (html.trim() || css.trim()) {
                    setPracticeMode(true);
                    setPracticeData({
                      html: { code: '', complete: !html.trim() },
                      css: { code: '', complete: !css.trim() }
                    });
                  }
                }}
                disabled={!html.trim() && !css.trim()}
                title={!html.trim() && !css.trim() ? 'Add code in Editor mode first' : 'Practice typing this code'}
                className={`px-3 py-1.5 text-xs font-medium rounded-r transition ${practiceMode
                  ? darkMode ? 'bg-purple-600 text-white' : 'bg-purple-500 text-white'
                  : (!html.trim() && !css.trim())
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : darkMode ? 'bg-gray-700 text-gray-400 hover:bg-gray-600' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
              >
                ⌨️ Practice
              </button>
            </div>
          </div>

          <div className="flex-1" style={{ minHeight: '350px' }}>
            {practiceMode ? (
              <GhostTyping
                key={activeTab} // Force remount when tab changes to trigger focus
                code={practiceData[activeTab].code}
                targetCode={(() => {
                  const code = activeTab === 'html' ? html : css;

                  // Remove comments based on language
                  let cleanedCode = code;
                  if (activeTab === 'html') {
                    // Remove HTML comments: <!-- ... -->
                    cleanedCode = cleanedCode.replace(/<!--[\s\S]*?-->/g, '');
                  } else {
                    // Remove CSS comments: /* ... */
                    cleanedCode = cleanedCode.replace(/\/\*[\s\S]*?\*\//g, '');
                  }

                  // Strip indentation and remove empty lines left by comment removal
                  return cleanedCode
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line.length > 0) // Remove empty lines
                    .join('\n');
                })()}
                onChange={(newCode) => {
                  setPracticeData(prev => ({
                    ...prev,
                    [activeTab]: { ...prev[activeTab], code: newCode }
                  }));
                }}
                onComplete={() => {
                  const newData = {
                    ...practiceData,
                    [activeTab]: { ...practiceData[activeTab], complete: true }
                  };
                  setPracticeData(newData);

                  // Auto-switch to the next incomplete tab
                  if (activeTab === 'html' && !newData.css.complete && css.trim()) {
                    setActiveTab('css');
                  } else if (activeTab === 'css' && !newData.html.complete && html.trim()) {
                    setActiveTab('html');
                  }

                  // Check if BOTH are complete
                  if (newData.html.complete && newData.css.complete) {
                    if (currentTemplate) {
                      markTemplateMastered(currentTemplate.id);
                    }
                  }
                }}
                darkMode={darkMode}
              />
            ) : activeTab === 'html' ? (
              <Editor
                height="100%"
                language="html"
                value={html}
                onChange={value => setHtml(value || '')}
                {...editorProps}
              />
            ) : (
              <Editor
                height="100%"
                language="css"
                value={css}
                onChange={value => setCss(value || '')}
                {...editorProps}
              />
            )}
          </div>
        </div>

        {/* Preview Panel */}
        <div className={`rounded-xl shadow-lg overflow-hidden flex flex-col ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-100'} border min-w-0`} style={{ minHeight: '400px' }}>
          <div className={`flex items-center justify-between px-4 py-3 border-b ${darkMode ? 'border-gray-700' : 'border-slate-200'}`}>
            <div className="flex items-center gap-2">
              <span className="text-lg">🧪</span>
              <p className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-slate-700'}`}>Live Preview</p>
            </div>
            <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-slate-500'}`}>Sandboxed iframe</span>
          </div>
          <div className="relative flex-1 bg-white" style={{ minHeight: '350px' }}>
            <iframe
              title="code-playground-preview"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              className="absolute inset-0 w-full h-full"
            />
            {/* Lock Overlay */}
            {practiceMode && !isMastered && !isSessionComplete && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gray-900/95 backdrop-blur-sm text-center p-6">
                <div className="text-5xl mb-4">🔒</div>
                <h3 className="text-xl font-bold text-white mb-2">Result Locked</h3>
                <div className="text-gray-300 max-w-xs space-y-2">
                  <p>Complete both HTML and CSS to unlock:</p>
                  <div className="flex justify-center gap-4 text-sm font-mono mt-2">
                    <span className={practiceData.html.complete ? "text-green-400" : "text-gray-500"}>
                      {practiceData.html.complete ? "✓ " : "○ "} HTML
                    </span>
                    <span className={practiceData.css.complete ? "text-green-400" : "text-gray-500"}>
                      {practiceData.css.complete ? "✓ " : "○ "} CSS
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CodePlayground;
