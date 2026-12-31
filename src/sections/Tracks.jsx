
import { useState } from "react";
import {
  Brain,
  Cloud,
  ShieldCheck,
  Code2,
  Workflow,
  ArrowUpRight,
  X,
  Layers
} from "lucide-react";

const tracks = [
  {
    id: "01",
    title: "AI & MACHINE LEARNING",
    category: "INTELLIGENCE",
    icon: Brain,
    description: "Explore intelligent systems, machine learning and AI-powered solutions for real-world challenges.",
    ideas: ["Predictive systems", "Generative AI", "Computer vision"]
  },
  {
    id: "02",
    title: "CLOUD & DEVOPS",
    category: "INFRASTRUCTURE",
    icon: Cloud,
    description: "Build scalable infrastructure and explore cloud computing, automation and modern deployment practices.",
    ideas: ["Cloud platforms", "CI/CD automation", "Containerisation"]
  },
  {
    id: "03",
    title: "CYBERSECURITY",
    category: "DIGITAL SECURITY",
    icon: ShieldCheck,
    description: "Explore innovative approaches to digital safety, privacy and secure technology.",
    ideas: ["Threat detection", "Data protection", "Secure systems"]
  },
  {
    id: "04",
    title: "WEB & APP DEVELOPMENT",
    category: "DIGITAL EXPERIENCES",
    icon: Code2,
    description: "Create meaningful digital experiences through modern web and mobile applications.",
    ideas: ["Web applications", "Mobile solutions", "UI/UX innovation"]
  },
  {
    id: "05",
    title: "AUTOMATION & OPEN INNOVATION",
    category: "FUTURE TECHNOLOGY",
    icon: Workflow,
    description: "Think beyond conventional boundaries and automate processes with creative technology.",
    ideas: ["Smart automation", "Connected systems", "Open innovation"]
  }
];

function Tracks() {
  const [selectedTrack, setSelectedTrack] = useState(null);

  return (
    <section id="tracks" className="relative py-28 px-6 bg-[#0D0D1B] overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute right-0 top-20 w-80 h-80 bg-violet-500/10 blur-[130px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 mb-6">
            <Layers size={17} />
            <span className="font-mono text-xs tracking-[4px]">EXPLORE THE POSSIBILITIES</span>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            FIND YOUR
            <span className="block text-cyan-400 mt-3">BATTLEFIELD.</span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6">
            Choose a domain that excites you, challenge the impossible and
            turn your technical creativity into something meaningful.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track) => {
            const Icon = track.icon;

            return (
              <div
                key={track.id}
                className="glass rounded-2xl p-7 border border-white/10 hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400/20 transition-all">
                    <Icon size={27} />
                  </div>
                  <span className="font-mono text-xs text-gray-600">{track.id}</span>
                </div>

                <p className="font-mono text-[10px] tracking-[2px] text-violet-400 mt-7">
                  {track.category}
                </p>

                <h3 className="font-heading text-lg font-bold mt-3 leading-7 group-hover:text-cyan-400 transition-colors">
                  {track.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-4">
                  {track.description}
                </p>

                <button
                  onClick={() => setSelectedTrack(track)}
                  className="mt-7 flex items-center gap-2 text-cyan-400 text-sm font-semibold hover:gap-4 transition-all"
                >
                  EXPLORE TRACK <ArrowUpRight size={17} />
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-center font-mono text-[10px] text-gray-500 tracking-widest mt-12">
          TRACKS SHOWN ARE PROPOSED CATEGORIES · OFFICIAL LIST TO BE CONFIRMED
        </p>
      </div>

      {selectedTrack && (
        <div
          onClick={() => setSelectedTrack(null)}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="glass border border-cyan-400/30 rounded-2xl max-w-lg w-full p-8 relative"
          >
            <button
              onClick={() => setSelectedTrack(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-cyan-400"
              aria-label="Close track details"
            >
              <X size={22} />
            </button>

            <p className="font-mono text-xs text-violet-400 tracking-widest">
              TRACK {selectedTrack.id}
            </p>

            <h3 className="font-heading text-xl font-bold text-cyan-400 mt-4 pr-6">
              {selectedTrack.title}
            </h3>

            <p className="text-gray-400 text-sm leading-7 mt-5">
              {selectedTrack.description}
            </p>

            <h4 className="font-mono text-xs text-gray-300 tracking-widest mt-8 mb-4">
              POSSIBLE AREAS TO EXPLORE
            </h4>

            <div className="flex flex-wrap gap-2">
              {selectedTrack.ideas.map((idea) => (
                <span
                  key={idea}
                  className="px-3 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs"
                >
                  {idea}
                </span>
              ))}
            </div>

            <p className="text-gray-500 text-xs mt-8">
              Illustrative track preview. Official details will be announced later.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Tracks;
