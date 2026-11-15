'use client';

import { useState, useEffect } from 'react';
import { LIVE_SOCIAL_PROOF_EVENTS } from '@/lib/utils';
import { FiCheckCircle, FiX } from 'react-icons/fi';

export default function SocialProofPopup() {
  const [currentEvent, setCurrentEvent] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    // Show first popup after 3 seconds
    const initialTimer = setTimeout(() => {
      triggerRandomEvent();
    }, 3000);

    // Periodically show every 14 seconds
    const interval = setInterval(() => {
      triggerRandomEvent();
    }, 14000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isDismissed]);

  const triggerRandomEvent = () => {
    const randomIndex = Math.floor(Math.random() * LIVE_SOCIAL_PROOF_EVENTS.length);
    setCurrentEvent(LIVE_SOCIAL_PROOF_EVENTS[randomIndex]);
    setIsVisible(true);

    // Auto-hide after 5 seconds
    setTimeout(() => {
      setIsVisible(false);
    }, 5500);
  };

  if (!currentEvent || !isVisible || isDismissed) return null;

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-sm animate-bounce-in transition-all duration-300">
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-cyan-200 dark:border-cyan-500/30 p-3.5 rounded-2xl shadow-xl shadow-cyan-900/10 flex items-start space-x-3 text-slate-900 dark:text-slate-100">
        <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-gradient-to-tr dark:from-cyan-500/20 dark:to-blue-500/20 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center flex-shrink-0 text-cyan-700 dark:text-cyan-400 mt-0.5">
          <FiCheckCircle size={20} className="animate-pulse" />
        </div>

        <div className="flex-1 pr-2">
          <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
            Someone from {currentEvent.city}
          </p>
          <p className="text-xs text-cyan-700 dark:text-cyan-300 font-black mt-0.5">
            just purchased {currentEvent.tool}
          </p>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
              {currentEvent.type}
            </span>
            <span className="text-[10px] text-slate-400">
              {currentEvent.time}
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsDismissed(true)}
          className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-1"
          title="Dismiss notification"
        >
          <FiX size={14} />
        </button>
      </div>
    </div>
  );
}
