
import {
  Trophy,
  Medal,
  Award,
  Star,
  Gift,
  Sparkles,
  Crown,
  Zap
} from "lucide-react";

const winners = [
  {
    position: "02",
    title: "FIRST RUNNER UP",
    subtitle: "THE SILVER ACHIEVERS",
    icon: Medal,
    color: "text-gray-300",
    border: "border-gray-400/30",
    glow: "hover:shadow-[0_0_35px_rgba(200,200,200,0.12)]",
    height: "lg:mt-12"
  },
  {
    position: "01",
    title: "GRAND CHAMPION",
    subtitle: "THE ULTIMATE INNOVATORS",
    icon: Crown,
    color: "text-cyan-400",
    border: "border-cyan-400/40",
    glow: "shadow-[0_0_35px_rgba(0,245,255,0.12)]",
    height: ""
  },
  {
    position: "03",
    title: "SECOND RUNNER UP",
    subtitle: "THE BRONZE BUILDERS",
    icon: Award,
    color: "text-orange-300",
    border: "border-orange-400/30",
    glow: "hover:shadow-[0_0_35px_rgba(251,146,60,0.12)]",
    height: "lg:mt-20"
  }
];

function Prizes() {
  return (
    <section id="prizes" className="relative py-28 px-6 bg-[#0D0D1B] overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute left-1/2 -top-20 -translate-x-1/2 w-[500px] h-[400px] bg-cyan-500/10 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-cyan-400 mb-6">
            <Trophy size={17} />
            <span className="font-mono text-xs tracking-[4px]">RECOGNISING EXCELLENCE</span>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            BUILD SOMETHING
            <span className="block text-cyan-400 mt-3">LEGENDARY.</span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6">
            Great ideas deserve recognition. Bring your best work, push your
            limits and make your mark.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7 items-start">
          {winners.map((winner) => {
            const Icon = winner.icon;

            return (
              <div
                key={winner.position}
                className={`glass rounded-3xl p-8 border ${winner.border} ${winner.glow} ${winner.height} transition-all duration-500 hover:-translate-y-2`}
              >
                <div className="flex justify-between items-center">
                  <span className={`font-heading text-5xl font-bold ${winner.color} opacity-80`}>
                    {winner.position}
                  </span>
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${winner.color}`}>
                    <Icon size={30} />
                  </div>
                </div>

                <div className="mt-9">
                  <p className={`font-mono text-[10px] tracking-[3px] ${winner.color}`}>
                    {winner.subtitle}
                  </p>
                  <h3 className="font-heading text-xl font-bold mt-3">
                    {winner.title}
                  </h3>
                </div>

                <div className="border-t border-white/10 mt-8 pt-7">
                  <p className="font-mono text-xs text-gray-500 tracking-widest">
                    PRIZE REWARD
                  </p>
                  <p className={`font-heading text-2xl font-bold mt-3 ${winner.color}`}>
                    TO BE ANNOUNCED
                  </p>
                  <p className="text-gray-500 text-xs mt-3">
                    Official prize details coming soon.
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 glass rounded-2xl border border-violet-400/20 p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-center gap-7">
            <div className="w-16 h-16 shrink-0 rounded-2xl bg-violet-400/10 text-violet-400 flex items-center justify-center">
              <Gift size={30} />
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-violet-400 font-mono text-xs tracking-widest">
                <Sparkles size={15} />
                SPECIAL RECOGNITION
              </div>
              <h3 className="font-heading text-lg font-bold mt-3">
                BEYOND THE PODIUM.
              </h3>
              <p className="text-gray-500 text-sm leading-7 mt-3">
                Exceptional creativity, technical execution and innovative
                thinking may receive additional recognition.
              </p>
            </div>

            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs">
              <Zap size={17} />
              <span>STAY TUNED</span>
            </div>
          </div>
        </div>

        <p className="text-center font-mono text-[10px] text-gray-500 tracking-widest mt-12">
          OFFICIAL PRIZES AND REWARDS WILL BE ANNOUNCED SOON
        </p>
      </div>
    </section>
  );
}

export default Prizes;
