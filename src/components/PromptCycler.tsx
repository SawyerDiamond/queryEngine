import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DYNAMIC_PROMPTS = [
  <>
    Show me all customers in North America who spent over{" "}
    <span className="text-mars-glow">$5,000</span> last quarter, grouped by
    their primary sector
  </>,
  <>
    Find the top <span className="text-mars-glow">3</span> performing sectors in{" "}
    <span className="text-mars-glow">Europe</span> and{" "}
    <span className="text-mars-glow">Asia</span> for Q2 2024, highlighting
    sustainable mining operations.
  </>,
  <>
    Identify transactions flagged as 'high risk' exceeding{" "}
    <span className="text-mars-glow">$10,000</span> originating from
    unauthorized regions
  </>,
  <>
    List all employees with sales growing more than{" "}
    <span className="text-mars-glow">15%</span> YoY, including their department
    lead and current commission tier
  </>,
];

export const PromptCycler = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % DYNAMIC_PROMPTS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-[200px] flex items-center mb-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="query-input">
          {DYNAMIC_PROMPTS[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
