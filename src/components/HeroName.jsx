import { motion, useReducedMotion } from "framer-motion";
import { heroWordVariants } from "../lib/motion";

/**
 * HeroName renders "PERATCHI MANIKANDAN" in the Netflix letter style.
 * Uses word-level GPU-accelerated reveals to avoid line-wrapping reflows
 * and sideways jitter. Accessible with single screen-reader h1 label.
 */
const HeroName = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <h1
      aria-label="Peratchi Manikandan"
      className="flex flex-col sm:flex-row items-center justify-center sm:gap-x-4 leading-[0.88] select-none tracking-tight cursor-default m-0 p-0 font-normal min-h-[4rem] sm:min-h-[5.5rem] md:min-h-[6.5rem] lg:min-h-[7.5rem]"
    >
      {/* First Name: PERATCHI */}
      <motion.span
        custom={prefersReducedMotion}
        variants={heroWordVariants}
        className="inline-block text-5xl sm:text-7xl md:text-8xl lg:text-[7.6rem] font-black text-[#D72638] tracking-wider"
        style={{
          textShadow:
            "0 4px 22px rgba(215, 38, 56, 0.38), 0 2px 4px rgba(17, 17, 17, 0.22)",
        }}
      >
        PERATCHI
      </motion.span>

      {/* Last Name: MANIKANDAN */}
      <motion.span
        custom={prefersReducedMotion}
        variants={heroWordVariants}
        className="inline-block text-5xl sm:text-7xl md:text-8xl lg:text-[7.6rem] font-black text-[#D72638] tracking-wider"
        style={{
          textShadow:
            "0 4px 22px rgba(215, 38, 56, 0.38), 0 2px 4px rgba(17, 17, 17, 0.22)",
        }}
      >
        MANIKANDAN
      </motion.span>
    </h1>
  );
};

export default HeroName;
