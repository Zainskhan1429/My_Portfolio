import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KonamiCode: React.FC = () => {
  const [sequence, setSequence] = useState<string[]>([]);
  const [isActive, setIsActive] = useState(false);

  const konami = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setSequence((prev) => {
        const newSequence = [...prev, e.key].slice(-10);
        if (JSON.stringify(newSequence) === JSON.stringify(konami)) {
          triggerEasterEgg();
          return [];
        }
        return newSequence;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const triggerEasterEgg = () => {
    setIsActive(true);
    setTimeout(() => setIsActive(false), 8000);
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Matrix Rain Effect */}
          <div className="absolute inset-0 grid grid-cols-20 gap-2 p-4">
            {[...Array(200)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: "100vh", opacity: [0, 1, 0] }}
                transition={{
                  duration: 2 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                className="text-primary font-jetbrains text-xs whitespace-nowrap overflow-hidden"
              >
                {Math.random().toString(2).substring(2, 10)}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-10 bg-background/80 border-2 border-primary p-12 rounded-2xl shadow-[0_0_100px_rgba(0,240,255,0.5)] text-center"
          >
            <h2 className="text-4xl font-bold font-orbitron text-primary mb-6 glow-blue">
              SYSTEM OVERRIDE: DEVELOPER MODE ACTIVATED
            </h2>
            <div className="grid grid-cols-2 gap-8 text-left font-jetbrains text-sm">
              <div className="space-y-4">
                <p>&gt; caffeine_level: CRITICAL</p>
                <p>&gt; debug_efficiency: 142%</p>
                <p>&gt; dark_theme_preference: 100%</p>
              </div>
              <div className="space-y-4">
                <p>&gt; code_readability: OVER 9000</p>
                <p>&gt; git_commits: TOO MANY</p>
                <p>&gt; sleep_cycle: UNDEFINED</p>
              </div>
            </div>
            <div className="mt-8 text-[10px] text-muted-foreground uppercase tracking-[0.5em] animate-pulse">
              PRESS ANY KEY TO EXIT_
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default KonamiCode;
