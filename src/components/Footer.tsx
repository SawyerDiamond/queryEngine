import { motion, useScroll, useTransform } from "framer-motion";
import { useScrollContext } from "../context/ScrollContext";

export const Footer = () => {
  const { scrollRef } = useScrollContext();

  const { scrollYProgress } = useScroll({
    container: scrollRef || undefined,
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0.85, 0.98],
    ["rgba(8, 9, 11, 1)", "rgba(8, 9, 11, 0)"],
  );

  const borderColor = useTransform(
    scrollYProgress,
    [0.85, 0.98],
    ["rgba(192, 176, 142, 0.15)", "rgba(192, 176, 142, 0)"],
  );

  return (
    <motion.footer
      className="fixed bottom-0 inset-x-0 h-[40px] z-50 flex items-center justify-between px-6 border-t pointer-events-none"
      style={{ backgroundColor, borderColor }}>
      <div className="flex items-center gap-3">
        <img src="/QE.svg" alt="QEng" className="w-4 h-4 opacity-35" />
        <span className="text-[8px] tracking-[0.2em] text-starlight/25 uppercase font-mono">
          Query Engine
        </span>
      </div>
    </motion.footer>
  );
};
