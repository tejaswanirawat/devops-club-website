
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Scene2 from "./Scene2";

export default function Intro({ onComplete }) {
  const [showScene2, setShowScene2] = useState(false);

  useEffect(() => {
    const sceneTimer = setTimeout(() => {
      setShowScene2(true);
    }, 1200);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 5500);

    return () => {
      clearTimeout(sceneTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="intro-container"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* SCENE 1: CYBERPUNK CITY */}
      <motion.div
        className="intro-city"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* SCENE 2: DEVOPS TITLE */}
      {showScene2 && <Scene2 />}

      {/* SKIP INTRO */}
      <button
        onClick={onComplete}
        className="intro-skip"
      >
        SKIP INTRO <span>→</span>
      </button>
    </motion.div>
  );
}
