import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { useRef } from "react";
import Showroom from "../canvas/Showroom";

export default function Experience({ darkMode }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.3],
    [0, 1, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 0.2],
    [30, 0]
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`relative overflow-hidden py-20 transition-colors duration-700 md:py-24 ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#e8e9eb] text-[#111111]"
      }`}
    >
      {/* Heading */}

      <motion.div
        style={{
          opacity,
          y,
        }}
        className="relative z-10 px-6 text-center"
      >
        <p className="text-[10px] uppercase tracking-[0.5em] opacity-40 md:text-xs">
          Discover
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Meet the BMW M4
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 opacity-60 md:text-base">
          Explore every angle of the machine.
          <br className="hidden md:block" />
          Drag to interact with the M4 in 3D.
        </p>
      </motion.div>

      {/* BMW 3D */}

      <motion.div
        style={{
          opacity,
          y,
        }}
        className="mt-2"
      >
        <Showroom darkMode={darkMode} />
      </motion.div>

      {/* Interaction hint */}

      <p className="-mt-6 text-center text-[10px] uppercase tracking-[0.3em] opacity-30">
        Drag to explore · Scroll to continue
      </p>

      {/* Transition statement */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.5,
        }}
        transition={{
          duration: 0.8,
        }}
        className="mx-auto mt-16 max-w-5xl border-t border-current/10 px-6 pt-12 text-center"
      >
        <p className="text-sm leading-7 opacity-50 md:text-base">
          Designed around precision, performance and the pure
          driving experience of BMW M.
        </p>
      </motion.div>
    </section>
  );
}