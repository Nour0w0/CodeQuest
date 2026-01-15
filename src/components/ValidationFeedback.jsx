import React from 'react';

function ValidationFeedback({ result, onClose, darkMode }) {
    if (!result) return null;

    const isSuccess = result.success;

    return (
        <div
            className={`fixed bottom-6 right-6 max-w-md rounded-lg shadow-2xl p-4 border-2 animate-slide-up z-50 ${isSuccess
                    ? darkMode
                        ? 'bg-green-900 border-green-600 text-green-100'
                        : 'bg-green-50 border-green-400 text-green-900'
                    : darkMode
                        ? 'bg-orange-900 border-orange-600 text-orange-100'
                        : 'bg-orange-50 border-orange-400 text-orange-900'
                }`}
        >
            <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">
                    {isSuccess ? '✅' : '💡'}
                </span>
                <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">
                        {isSuccess ? 'Success!' : 'Not Quite Right'}
                    </h3>
                    <p className="text-sm opacity-90">{result.message}</p>
                </div>
                <button
                    onClick={onClose}
                    className={`flex-shrink-0 text-xl hover:opacity-70 transition ${darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}
                >
                    ×
                </button>
            </div>
        </div>
    );
}

export default ValidationFeedback;
