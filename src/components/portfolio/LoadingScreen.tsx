import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('INITIALIZING PORTFOLIO...');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 150);

    const texts = [
      'INITIALIZING PORTFOLIO...',
      'LOADING 3D ASSETS...',
      'CALIBRATING HOLOGRAPHIC UI...',
      'ESTABLISHING CONNECTION...',
      'SYSTEMS CHECK: OK'
    ];
    
    let textIdx = 0;
    const textInterval = setInterval(() => {
      textIdx = (textIdx + 1) % texts.length;
      setText(texts[textIdx]);
    }, 1200);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background text-primary"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative w-32 h-32 mb-8">
        {/* Simple CSS 3D Cube as Logo */}
        <div className="cube-loader">
          <div className="side front"></div>
          <div className="side back"></div>
          <div className="side left"></div>
          <div className="side right"></div>
          <div className="side top"></div>
          <div className="side bottom"></div>
        </div>
      </div>

      <div className="w-64 md:w-96 text-center">
        <div className="font-jetbrains text-sm mb-2 tracking-widest glitch-text">
          {text}
        </div>
        <div className="relative h-1 w-full bg-muted overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
        <div className="mt-2 font-jetbrains text-xs text-muted-foreground">
          {Math.min(100, progress)}%
        </div>
      </div>

      <style>{`
        .cube-loader {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          animation: rotate-cube 4s infinite linear;
        }
        .side {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px solid hsl(var(--primary));
          background: rgba(0, 240, 255, 0.1);
        }
        .front  { transform: translateZ(16px); }
        .back   { transform: rotateY(180deg) translateZ(16px); }
        .left   { transform: rotateY(-90deg) translateZ(16px); }
        .right  { transform: rotateY(90deg) translateZ(16px); }
        .top    { transform: rotateX(90deg) translateZ(16px); }
        .bottom { transform: rotateX(-90deg) translateZ(16px); }

        @keyframes rotate-cube {
          from { transform: rotateX(0) rotateY(0) rotateZ(0); }
          to { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
        }
      `}</style>
    </motion.div>
  );
};

export default LoadingScreen;
