import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const BackgroundText = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Moves slowly in opposite direction of scroll for parallax
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden flex items-center justify-center -z-10 select-none pointer-events-none">
      <motion.h2 
        style={{ y }}
        className="text-[15vw] font-black uppercase text-outline tracking-tighter opacity-70 whitespace-nowrap"
      >
        {text}
      </motion.h2>
    </div>
  );
};

export default BackgroundText;
