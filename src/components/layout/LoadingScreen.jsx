import { useEffect } from "react";
import { motion } from "framer-motion";
import { philosophy } from "@/data/personal";
import BrandMark from "@/components/common/BrandMark";

export default function LoadingScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1500);
    return () => clearTimeout(timer);
  }, [onDone]);
  return (
    <div className="fixed inset-0 grid place-content-center text-center">
      <motion.div
        className="text-6xl"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.6 }}
      >
        <BrandMark />
      </motion.div>
      <motion.div
        className="h-px bg-acc my-3"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.4 }}
      />
      <p className="font-mono text-sm">DHAIRYA DAVE</p>
      <div className="mt-4 flex justify-center gap-2 font-mono text-xs text-acc">
        {philosophy.split(" ").map((word, index) => (
          <motion.span
            key={word}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 + index * 0.18, duration: 0.2 }}
          >
            {word}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
