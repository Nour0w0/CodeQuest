import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

function CelebrationEffect() {
  useEffect(() => {
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <div className="bg-green-500 text-white px-8 py-4 rounded-lg shadow-2xl text-2xl font-bold animate-bounce">
        🎉 Challenge Complete! 🎉
      </div>
    </div>
  );
}

export default CelebrationEffect;
