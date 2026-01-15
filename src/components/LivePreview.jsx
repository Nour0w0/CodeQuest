import React, { useEffect, useRef } from 'react';

function LivePreview({ code, darkMode }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Create a blob URL to avoid cross-origin issues
    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            * {
              box-sizing: border-box;
            }
            body { 
              margin: 0; 
              padding: 20px; 
              font-family: Arial, sans-serif;
              min-height: 100vh;
            }
            ${code.css || ''}
          </style>
        </head>
        <body>
          ${code.html || ''}
          <script>
            try {
              ${code.js || ''}
            } catch (error) {
              console.error('JavaScript Error:', error);
              document.body.innerHTML += '<div style="color: red; padding: 10px; border: 2px solid red; margin: 10px; border-radius: 5px;"><strong>Error:</strong> ' + error.message + '</div>';
            }
          </script>
        </body>
      </html>
    `;

    // Use srcdoc instead of trying to write to the document
    iframe.srcdoc = htmlContent;
  }, [code]);

  return (
    <div className={`flex-1 flex flex-col rounded-lg shadow-lg overflow-hidden min-w-0 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className={`px-4 py-2.5 font-medium border-b flex-shrink-0 ${darkMode ? 'border-gray-700 text-white' : 'border-gray-200'}`}>
        <span className="mr-2">👁️</span>
        Live Preview
      </div>
      <div className="flex-1 overflow-hidden min-h-0">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          sandbox="allow-scripts"
          title="preview"
          style={{ backgroundColor: 'white' }}
        />
      </div>
    </div>
  );
}

export default LivePreview;
