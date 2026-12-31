
import { motion } from "framer-motion";

export default function Scene2() {
  return (
    <section className="scene-two">

      <div className="scene-two-overlay" />

      {/* Small introductory text */}
      <motion.p
        className="scene-two-label"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        INITIALIZING THE FUTURE
      </motion.p>

      {/* Main DEVOPS title */}
      <div className="scene-two-title-wrapper">

        <motion.h1
          className="scene-two-title"
          initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
          animate={{
            opacity: 1,
            scale: [0.5, 1.12, 1],
            filter: "blur(0px)"
          }}
          transition={{
            duration: 1.5,
            ease: "easeOut"
          }}
        >
          DEVOPS
        </motion.h1>

        <motion.h1
          className="scene-two-glitch"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0, 0.6, 0] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatDelay: 1
          }}
        >
          DEVOPS
        </motion.h1>

      </div>

      {/* Animated underline */}
      <motion.div
        className="scene-two-line"
        initial={{ width: 0 }}
        animate={{ width: "240px" }}
        transition={{ duration: 1, delay: 0.8 }}
      />

      {/* Subtitle */}
      <motion.p
        className="scene-two-subtitle"
        initial={{ opacity: 0, letterSpacing: "2px" }}
        animate={{ opacity: 1, letterSpacing: "7px" }}
        transition={{ duration: 1, delay: 1 }}
      >
        BEYOND THE POSSIBLE
      </motion.p>

    </section>
  );
}
