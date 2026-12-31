
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Terminal, Activity } from "lucide-react";
import About from "../sections/About";
import { Link } from "react-router-dom";
export default function Home() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center
        overflow-hidden bg-[#080817]">

        {/* City background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('${import.meta.env.BASE_URL}images/cyberpunk-city.png')",
          }}
        />

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r
          from-[#080817] via-[#080817]/80 to-[#080817]/25" />

        <div className="absolute inset-0 bg-gradient-to-t
          from-[#080817] via-transparent to-[#080817]/50" />

        {/* Neon atmospheric lighting */}
        <div className="absolute top-[20%] right-[10%]
          w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full" />

        <div className="absolute bottom-[10%] left-[35%]
          w-72 h-72 bg-cyan-400/10 blur-[120px] rounded-full" />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,217,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.4) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-[1500px]
          mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-24">

          <div className="max-w-5xl">

            {/* Top technical label */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-8 h-px bg-cyan-400 shadow-[0_0_10px_#00d9ff]" />

              <span className="font-mono text-cyan-300
                text-[10px] md:text-xs tracking-[4px]">
                BENNETT UNIVERSITY / TECHNOLOGY COMMUNITY
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 45, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-heading font-black
                text-6xl sm:text-7xl md:text-8xl lg:text-[125px]
                leading-[0.9] tracking-[-5px] text-white"
            >
              WE ARE

              <span className="block mt-3 cyber-gradient-text
                drop-shadow-[0_0_25px_rgba(0,217,255,0.2)]">
                DEVOPS.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="max-w-xl mt-9 text-gray-300
                text-sm md:text-lg leading-8"
            >
              Where technology meets imagination. We build,
              automate and innovate through collaboration,
              experimentation and the power of community.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <button
                onClick={scrollToAbout}
                className="group flex items-center gap-4
                  px-7 py-4 bg-cyan-400 text-[#080817]
                  font-black text-xs tracking-widest
                  rounded-sm transition-all duration-300
                  hover:bg-white
                  hover:shadow-[0_0_30px_rgba(0,217,255,0.55)]"
              >
                EXPLORE DEVOPS
                <ArrowUpRight size={18}
                  className="group-hover:translate-x-1
                  group-hover:-translate-y-1 transition-transform"
                />
              </button>

              <a
                href="/events"
                className="group flex items-center gap-4
                  px-7 py-4 border border-purple-400/50
                  bg-purple-500/10 backdrop-blur-md
                  text-white font-bold text-xs tracking-widest
                  rounded-sm transition-all duration-300
                  hover:border-cyan-400 hover:text-cyan-300
                  hover:shadow-[0_0_25px_rgba(135,60,255,0.3)]"
              >
                DISCOVER EVENTS
                <ArrowUpRight size={18}
                  className="group-hover:translate-x-1
                  group-hover:-translate-y-1 transition-transform"
                />
              </a>
            </motion.div>

            {/* Technical status indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 1 }}
              className="flex flex-wrap items-center gap-6
                md:gap-10 mt-16 pt-6
                border-t border-white/10"
            >
              <div className="flex items-center gap-2">
                <Terminal size={15} className="text-cyan-400" />
                <span className="font-mono text-[9px]
                  tracking-widest text-gray-400">
                  BUILD / CREATE
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Activity size={15} className="text-purple-400" />
                <span className="font-mono text-[9px]
                  tracking-widest text-gray-400">
                  INNOVATE / CONNECT
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full
                  bg-lime-400 shadow-[0_0_10px_#a6ff4d]" />
                <span className="font-mono text-[9px]
                  tracking-widest text-gray-400">
                  SYSTEM ONLINE
                </span>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Vertical side label */}
        <div className="hidden lg:block absolute right-8
          top-1/2 -translate-y-1/2">
          <p className="font-mono text-[9px] tracking-[5px]
            text-cyan-400/60 [writing-mode:vertical-rl]">
            ENGINEERING THE NEXT GENERATION
          </p>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToAbout}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2
            flex flex-col items-center gap-2 text-gray-400
            hover:text-cyan-300 transition-colors"
        >
          <span className="font-mono text-[9px] tracking-[4px]">
            SCROLL TO EXPLORE
          </span>
          <ArrowDown size={17} />
        </motion.button>

      </section>
      {/* ICY GLASS EVENT TICKER */}
<section className="relative overflow-hidden border-y border-[#BDFBFF]/30 bg-[#BDFBFF]/[0.04] backdrop-blur-xl py-5">

  {/* Soft icy glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#BDFBFF]/[0.09] to-transparent pointer-events-none" />

  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-3/4 h-px bg-[#D8FCFF] shadow-[0_0_15px_3px_rgba(189,251,255,0.7)]" />

  <div className="relative flex items-center justify-center gap-5 flex-wrap px-5">

    <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#BDFBFF] drop-shadow-[0_0_8px_rgba(189,251,255,0.8)]">
      NEXT EVENT
    </span>

    <span className="hidden sm:block h-5 w-px bg-[#BDFBFF]/40" />

    <h2 className="font-black text-sm md:text-base tracking-wider text-[#F5F3FF]">
      SOMETHING BIG IS COMING
    </h2>

    <span className="font-mono text-xs text-[#C9F9FF]">
      DATE: TO BE ANNOUNCED
    </span>

    <span className="font-mono text-xs text-[#C9F9FF]">
      VENUE: TO BE ANNOUNCED
    </span>

  </div>
</section>

      {/* ABOUT SECTION */}
      <section id="about">
        <About />
      </section>

    </main>
  );
}
