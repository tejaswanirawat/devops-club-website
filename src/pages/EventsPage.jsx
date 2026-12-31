
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Rocket,
  Code2,
  Users,
  Zap,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const events = [
  {
    number: "01",
    title: "HACKATHONS",
    subtitle: "IDEAS INTO IMPACT",
    description: "Challenge yourself. Collaborate. Build something extraordinary.",
    image: "/images/hackathon-event.png",
    icon: Rocket,
    color: "text-cyan-300",
    size: "lg:col-span-2",
  },
  {
    number: "02",
    title: "WORKSHOPS",
    subtitle: "LEARN BY BUILDING",
    description: "Explore tools and technologies through hands-on experiences.",
    image: "/images/workshops-event.png",
    icon: Code2,
    color: "text-purple-300",
    size: "",
  },
  {
    number: "03",
    title: "COMMUNITY",
    subtitle: "CONNECT & CREATE",
    description: "Meet curious minds, share ideas and grow together.",
    image: "/images/community-event.png",
    icon: Users,
    color: "text-lime-300",
    size: "lg:col-span-2",
  },
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#080817] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: "url('${import.meta.env.BASE_URL}images/events-hero.png')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#080817] via-[#080817]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080817] via-transparent to-[#080817]/40" />

        <div className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,217,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.4) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-[1500px] mx-auto w-full px-6 md:px-14 lg:px-24 pt-36 pb-28"
        >
          <div className="flex items-center gap-3 mb-9">
            <span className="w-10 h-px bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />
            <span className="font-mono text-cyan-300 text-[10px] tracking-[5px]">
              DEVOPS CLUB / EVENT UNIVERSE
            </span>
          </div>

          <h1 className="font-heading font-black text-6xl sm:text-7xl md:text-8xl lg:text-[125px] leading-[0.88] tracking-[-5px]">
           <span className="block relative">
  WE DON'T
</span>

<span className="block cyber-gradient-text mt-4 relative glitch-heading">
  JUST BUILD.
</span>

<span className="block text-white mt-4 relative">
  WE EXPERIENCE.
</span>
          </h1>

          <p className="max-w-xl text-gray-300 text-sm md:text-lg leading-8 mt-9">
            Every event is a new opportunity to experiment,
            collaborate and push beyond what you thought
            was possible.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#event-categories"
              className="group flex items-center gap-4 px-7 py-4 bg-cyan-400 text-[#080817] font-black text-xs tracking-widest hover:bg-white hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all"
            >
              EXPLORE EVENTS
              <ArrowDown size={17} className="group-hover:translate-y-1 transition-transform" />
            </a>

            <Link
              to="/team"
              className="flex items-center gap-3 px-7 py-4 border border-white/30 bg-white/5 backdrop-blur-lg text-white font-bold text-xs tracking-widest hover:border-purple-400 hover:text-purple-300 transition-all"
            >
              MEET THE COMMUNITY
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="absolute bottom-9 right-8 hidden md:block font-mono text-[9px] tracking-[4px] text-cyan-300/60 [writing-mode:vertical-rl]">
          DISCOVER / PARTICIPATE / INNOVATE
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="relative border-y border-white/10 bg-[#0d0c20] py-7 overflow-hidden">
        <div className="flex justify-around items-center gap-8 flex-wrap px-5">
          {["THINK BIGGER", "BUILD TOGETHER", "LEARN CONSTANTLY", "CREATE IMPACT"].map((item, index) => (
            <div key={item} className="flex items-center gap-3">
              <Sparkles size={15} className="text-cyan-400" />
              <span className="font-mono text-[10px] md:text-xs tracking-[3px] text-gray-300">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* EVENT CATEGORIES */}
      <section id="event-categories" className="relative py-28 md:py-36 px-6 md:px-12 lg:px-20">

        <div className="absolute top-40 -left-40 w-96 h-96 bg-purple-600/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-20 -right-40 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full" />

        <div className="relative z-10 max-w-[1400px] mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="font-mono text-purple-400 text-[10px] tracking-[5px] mb-5">
              01 / THE EXPERIENCE
            </p>

            <h2 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl leading-tight">
              FIND YOUR
              <span className="block cyber-gradient-text">NEXT CHALLENGE.</span>
            </h2>

            <p className="text-gray-400 mt-6 max-w-xl text-sm md:text-base leading-8">
              Different experiences. Different challenges.
              One community driven by the desire to create.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            {events.map((event, index) => {
              const Icon = event.icon;

              return (
                <motion.article
                  key={event.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.12 }}
                  className={`group relative min-h-[390px] rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-500 ${event.size}`}
                >
                <div 
                   className="absolute -inset-1 bg-gradient-to-br from-cyan-400/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-400/20 group-hover:via-purple-500/10 group-hover:to-pink-500/20 blur-xl transition-all duration-700" />
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                    style={{ backgroundImage: `url('${event.image}')` }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080817] via-[#080817]/55 to-[#080817]/10 group-hover:via-[#080817]/45 transition-all" />

                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-cyan-500/10 opacity-50 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-cyan-400/60 group-hover:shadow-[inset_0_0_25px_rgba(0,217,255,0.08),0_0_25px_rgba(0,217,255,0.15)] transition-all duration-700 pointer-events-none" />
                  <div className="relative z-10 h-full min-h-[390px] p-7 md:p-9 flex flex-col justify-between">

                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-xl border border-white/20 bg-black/30 backdrop-blur-xl flex items-center justify-center ${event.color}`}>
                        <Icon size={23} />
                      </div>

                      <span className="font-mono text-xs text-white/60">
                        /{event.number}
                      </span>
                    </div>

                    <div>
                      <p className={`font-mono text-[9px] tracking-[4px] mb-4 ${event.color}`}>
                        {event.subtitle}
                      </p>

                      <h3 className="font-heading font-black text-3xl md:text-4xl tracking-wide">
                        {event.title}
                      </h3>

                      <p className="text-gray-300 text-sm leading-7 mt-4 max-w-md">
                        {event.description}
                      </p>

                      <div className="flex items-center gap-3 mt-7 text-cyan-300 font-mono text-[10px] tracking-widest">
                        EXPLORE EXPERIENCE
                        <ArrowUpRight size={17} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>

                  </div>
                </motion.article>
              );
            })}

          </div>
        </div>
      </section>

      {/* FLAGSHIP HACKATHON */}
      <section className="relative px-6 md:px-12 lg:px-20 pb-32">

        <div className="max-w-[1400px] mx-auto">

          <div className="relative min-h-[570px] rounded-3xl overflow-hidden border border-purple-400/30 group">

            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1500ms] group-hover:scale-105"
              style={{
                backgroundImage: "url('${import.meta.env.BASE_URL}images/flagship-hackathon.png')",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#080817] via-[#080817]/85 to-[#080817]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080817]/80 to-transparent" />

            <div className="relative z-10 min-h-[570px] flex items-center p-8 md:p-14 lg:p-20">

              <div className="max-w-2xl">

                <div className="inline-flex items-center gap-3 px-4 py-3 border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-xl mb-8">
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                  <span className="font-mono text-cyan-300 text-[9px] tracking-[3px]">
                    DEVOPS CLUB / FLAGSHIP EXPERIENCE
                  </span>
                </div>

                <h2 className="font-heading text-5xl md:text-7xl font-black leading-[0.95]">
                  THE NEXT
                  <span className="block cyber-gradient-text mt-3">
                    BIG THING.
                  </span>
                </h2>

                <p className="text-gray-300 leading-8 text-sm md:text-base mt-7 max-w-xl">
                  A flagship hackathon bringing together developers,
                  designers and problem-solvers to turn ambitious
                  ideas into meaningful solutions.
                </p>

                <Link
                  to="/tracks"
                  className="inline-flex items-center gap-4 mt-9 px-7 py-4 bg-cyan-400 text-[#080817] font-black text-xs tracking-widest hover:bg-white hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all"
                >
                  EXPLORE HACKATHON
                  <ArrowUpRight size={18} />
                </Link>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL MESSAGE */}
      <section className="relative py-24 border-t border-white/10 text-center px-6">

        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent" />

        <div className="relative z-10">
          <Zap className="mx-auto text-cyan-400 mb-7" size={35} />

          <p className="font-mono text-purple-400 text-[10px] tracking-[5px] mb-5">
            YOUR NEXT EXPERIENCE STARTS HERE
          </p>

          <h2 className="font-heading font-black text-3xl md:text-5xl">
            DON'T JUST WATCH.
            <span className="block cyber-gradient-text mt-2">
              BE PART OF IT.
            </span>
          </h2>

          <p className="text-gray-400 text-sm mt-6">
            Learn something new. Meet your people. Build something real.
          </p>
        </div>
      </section>

    </main>
  );
}
