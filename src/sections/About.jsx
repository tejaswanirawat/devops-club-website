
import { motion } from "framer-motion";
import {
  Cpu,
  Cloud,
  Code2,
  Network,
  ArrowUpRight,
  Zap,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const pillars = [
  {
    number: "01",
    icon: Cpu,
    title: "THINK DIFFERENTLY",
    description:
      "Explore new technologies, question limitations and approach challenges with curiosity.",
    color: "text-cyan-400",
    border: "hover:border-cyan-400/60",
  },
  {
    number: "02",
    icon: Network,
    title: "BUILD TOGETHER",
    description:
      "Connect passionate minds, exchange ideas and create meaningful things through collaboration.",
    color: "text-purple-400",
    border: "hover:border-purple-400/60",
  },
  {
    number: "03",
    icon: Rocket,
    title: "CREATE THE FUTURE",
    description:
      "Turn innovative ideas into practical experiences that make a difference.",
    color: "text-pink-400",
    border: "hover:border-pink-400/60",
  },
];

const technologies = [
  "CLOUD COMPUTING",
  "DEVOPS",
  "AUTOMATION",
  "AI & ML",
  "CYBERSECURITY",
  "SOFTWARE ENGINEERING",
];

export default function About() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden
      bg-[#09091b]">

      {/* Background lighting */}
      <div className="absolute top-20 -left-40 w-96 h-96
        bg-purple-600/10 blur-[130px] rounded-full" />

      <div className="absolute bottom-20 -right-40 w-96 h-96
        bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="relative z-10 max-w-[1400px]
        mx-auto px-6 md:px-12 lg:px-20">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-cyan-400" />
            <span className="font-mono text-cyan-400
              text-[10px] tracking-[5px]">
              01 / WHO WE ARE
            </span>
          </div>

          <h2 className="font-heading font-black
            text-4xl md:text-6xl lg:text-7xl
            leading-tight text-white">
            MORE THAN
            <br />
            <span className="cyber-gradient-text">
              TECHNOLOGY.
            </span>
            <br />
            A COMMUNITY.
          </h2>

          <p className="mt-7 max-w-2xl text-gray-400
            text-sm md:text-base leading-8">
            We are the DevOps Club at Bennett University —
            a community driven by curiosity, creativity and
            a passion for building what's next.
          </p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-8
          items-stretch">

          {/* Left visual panel */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[390px] md:min-h-[500px]
              rounded-2xl overflow-hidden border
              border-purple-400/25 group"
          >

            {/* Image background — added later */}
            <div
              className="absolute inset-0 bg-cover bg-center
                transition-transform duration-1000
                group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('${import.meta.env.BASE_URL}images/devops-tech-environment.png')",
              }}
            />

            <div className="absolute inset-0
              bg-gradient-to-t from-[#080817]
              via-[#080817]/65 to-[#080817]/20" />

            <div className="absolute inset-0
              bg-gradient-to-br from-purple-600/20
              to-cyan-500/10" />

            {/* Visual content */}
            <div className="relative z-10 h-full min-h-[390px]
              md:min-h-[500px] flex flex-col
              justify-between p-7 md:p-10">

              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px]
                  text-cyan-300 tracking-[3px]">
                  SYSTEM / 001
                </span>

                <span className="flex items-center gap-2
                  text-[9px] text-lime-300 font-mono">
                  <span className="w-2 h-2 rounded-full
                    bg-lime-400 animate-pulse" />
                  ACTIVE
                </span>
              </div>

              <div>
                <div className="w-16 h-16 mb-7 rounded-2xl
                  border border-cyan-400/40
                  bg-cyan-400/10 backdrop-blur-xl
                  flex items-center justify-center
                  shadow-[0_0_30px_rgba(0,217,255,0.15)]">
                  <Code2 size={32} className="text-cyan-300" />
                </div>

                <p className="font-mono text-[10px]
                  text-purple-300 tracking-[4px] mb-4">
                  THE DEVOPS MINDSET
                </p>

                <h3 className="font-heading text-3xl
                  md:text-5xl font-black leading-tight
                  text-white">
                  CREATE.
                  <br />
                  COLLABORATE.
                  <br />
                  <span className="text-cyan-400">
                    INNOVATE.
                  </span>
                </h3>

                <p className="text-gray-300 text-sm
                  leading-7 mt-5 max-w-md">
                  Bringing technology, people and ideas
                  together to shape tomorrow.
                </p>
              </div>

              <div className="flex items-center
                justify-between border-t border-white/15
                pt-5 mt-8">
                <span className="font-mono text-[9px]
                  tracking-widest text-gray-400">
                  BENNETT UNIVERSITY
                </span>
                <ArrowUpRight className="text-cyan-400" />
              </div>
            </div>
          </motion.div>

          {/* Right pillar cards */}
          <div className="flex flex-col gap-4">

            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className={`group flex-1 p-6 md:p-8
                    rounded-xl border border-white/10
                    bg-white/[0.025] backdrop-blur-xl
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:bg-white/[0.05]
                    ${pillar.border}`}
                >

                  <div className="flex justify-between
                    items-start mb-6">

                    <div className={`w-12 h-12 rounded-xl
                      flex items-center justify-center
                      bg-white/[0.04] border border-white/10
                      ${pillar.color}
                      group-hover:shadow-[0_0_20px_currentColor]
                      transition-all duration-300`}>
                      <Icon size={23} />
                    </div>

                    <span className="font-mono text-xs
                      text-gray-600">
                      /{pillar.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg
                    font-bold tracking-wider text-white
                    group-hover:text-cyan-300
                    transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-gray-400 text-sm
                    leading-7 mt-3 max-w-md">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}

          </div>
        </div>

        {/* Technology ecosystem */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 pt-10 border-t border-white/10"
        >

          <div className="flex flex-wrap justify-between
            items-center gap-5 mb-8">
            <div>
              <p className="font-mono text-[10px]
                text-purple-400 tracking-[4px]">
                OUR ECOSYSTEM
              </p>

              <h3 className="text-xl md:text-2xl
                font-heading font-bold mt-2">
                EXPLORING WHAT'S NEXT.
              </h3>
            </div>

            <Zap className="text-cyan-400" size={27} />
          </div>

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology, index) => (
              <div
                key={technology}
                className="px-5 py-3 rounded-lg
                  border border-white/10
                  bg-white/[0.025]
                  text-gray-300 text-[10px]
                  font-mono tracking-widest
                  hover:border-cyan-400/50
                  hover:text-cyan-300
                  hover:bg-cyan-400/5
                  transition-all duration-300"
              >
                {technology}
              </div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
