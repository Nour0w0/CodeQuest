import React from 'react';

function ProgressBar({ completed, total }) {
  const percentage = Math.round((completed / total) * 100);
  const stars = '⭐'.repeat(Math.min(completed, 5));

  return (
    <div className="flex items-center gap-3">
      <div className="text-sm font-medium">
        Progress: {completed}/{total}
      </div>
      <div className="w-32 h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
        <div 
          className="h-full bg-yellow-400 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-lg">
        {stars}
      </div>
    </div>
  );
}

export default ProgressBar;
