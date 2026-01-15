import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function LevelUpModal({ levelId, xpReward, onClose }) {
  return (
    <AnimatePresence>
      {levelId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 bg-slate-900/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 18, stiffness: 220 }}
            className="relative z-10 bg-white rounded-2xl shadow-2xl px-8 py-10 max-w-md w-full text-center border border-indigo-100"
          >
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-400 font-semibold">Level Up</p>
              <h2 className="text-3xl font-bold text-slate-800">You conquered {levelId.replace('-', ' ')}!</h2>
              <p className="text-slate-600">+{xpReward} XP earned. Keep going to unlock the next area.</p>
              <button
                onClick={onClose}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
              >
                Continue Journey
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default LevelUpModal;


