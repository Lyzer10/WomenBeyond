"use client";

// Adapted from "Scroll word reveal" by motiondotdev on 21st.dev.
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

function Word({
  children,
  progress,
  start,
}: {
  children: string;
  progress: MotionValue<number>;
  start: number;
}) {
  const opacity = useTransform(progress, [start, start + 0.15], [0.25, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Words light up one after another as they scroll into view. */
export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "center 0.55"],
  });
  const words = text.split(" ");

  return (
    <span ref={ref} className="scroll-words">
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {reducedMotion
          ? text
          : words.map((word, index) => (
              <Word
                key={`${word}-${index}`}
                progress={scrollYProgress}
                start={(index / words.length) * 0.85}
              >
                {word}
              </Word>
            ))}
      </span>
    </span>
  );
}
