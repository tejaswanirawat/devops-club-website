
import {
  Handshake,
  Sparkles,
  ArrowUpRight,
  Building2,
  Globe,
  Megaphone
} from "lucide-react";

const partnershipBenefits = [
  {
    icon: <Globe size={22} />,
    title: "REACH INNOVATORS",
    description: "Connect with ambitious students, developers and emerging technology enthusiasts."
  },
  {
    icon: <Megaphone size={22} />,
    title: "BUILD VISIBILITY",
    description: "Create meaningful brand visibility within the university innovation community."
  },
  {
    icon: <Building2 size={22} />,
    title: "CREATE IMPACT",
    description: "Support practical learning, collaboration and technology-driven problem solving."
  }
];

function Sponsors() {
  return (
    <section id="sponsors" className="relative py-28 px-6 bg-[#080812] overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute right-0 top-10 w-80 h-80 bg-violet-500/10 blur-[130px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 mb-6">
            <Handshake size={18} />
            <span className="font-mono text-xs tracking-[4px]">POWERED BY COLLABORATION</span>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            GREAT THINGS
            <span className="block text-cyan-400 mt-3">ARE BUILT TOGETHER.</span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6">
            We believe innovation grows stronger when communities,
            organisations and technology leaders come together.
          </p>
        </div>

        <div className="glass rounded-3xl border border-cyan-400/20 p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-violet-500/10" />

          <div className="relative z-10">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <Handshake size={38} />
            </div>

            <p className="font-mono text-xs text-violet-400 tracking-[3px] mt-8">
              PARTNERSHIP ANNOUNCEMENTS
            </p>

            <h3 className="font-heading text-2xl md:text-3xl font-bold mt-4">
              OUR PARTNERS ARE
              <span className="block text-cyan-400 mt-2">COMING SOON.</span>
            </h3>

            <p className="text-gray-500 max-w-xl mx-auto leading-7 mt-6">
              We're working towards building meaningful partnerships.
              Official sponsor details and partner announcements will
              appear here once confirmed.
            </p>

            <div className="inline-flex items-center gap-2 mt-9 px-5 py-3 rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-cyan-400 font-mono text-xs tracking-widest">
              <Sparkles size={16} />
              <span>PARTNERSHIPS IN PROGRESS</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {partnershipBenefits.map((benefit) => (
            <div key={benefit.title} className="glass rounded-2xl p-7 border border-white/10 hover:border-violet-400/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-violet-400/10 text-violet-400 flex items-center justify-center">
                {benefit.icon}
              </div>
              <h3 className="font-heading text-sm font-bold mt-6">
                {benefit.title}
              </h3>
              <p className="text-gray-500 text-sm leading-7 mt-3">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center font-mono text-[10px] text-gray-600 tracking-widest mt-12">
          OFFICIAL PARTNERS WILL BE FEATURED HERE
        </p>
      </div>
    </section>
  );
}

export default Sponsors;
