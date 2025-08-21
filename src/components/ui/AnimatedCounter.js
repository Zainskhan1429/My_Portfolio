import React, { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { animate } from 'framer-motion';

const AnimatedCounter = ({ to, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const node = ref.current;
      const value = parseInt(node.textContent, 10);

      const controls = animate(value, to, {
        duration: 2,
        onUpdate(value) {
          node.textContent = Math.round(value);
        }
      });

      return () => controls.stop();
    }
  }, [isInView, to]);

  return (
    <span ref={ref}>
      {0}
    </span>
  );
};

export default AnimatedCounter;
