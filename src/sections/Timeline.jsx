
import {
  CalendarDays,
  ClipboardList,
  Users,
  Rocket,
  Code2,
  Send,
  Scale,
  Trophy,
  Clock3
} from "lucide-react";

const events = [
  {
    number: "01",
    title: "REGISTRATION OPENS",
    description: "Get your team together and secure your place in the hackathon.",
    icon: ClipboardList
  },
  {
    number: "02",
    title: "REGISTRATION CLOSES",
    description: "The registration window comes to an end.",
    icon: Clock3
  },
  {
    number: "03",
    title: "TEAM CONFIRMATION",
    description: "Participant and team details are reviewed and confirmed.",
    icon: Users
  },
  {
    number: "04",
    title: "HACKATHON BEGINS",
    description: "The challenge begins. Start brainstorming, building and collaborating.",
    icon: Rocket
  },
  {
    number: "05",
    title: "HACKING ENDS",
    description: "Complete your solution and prepare your final submission.",
    icon: Code2
  },
  {
    number: "06",
    title: "SUBMISSION DEADLINE",
    description: "Submit your project and required documentation.",
    icon: Send
  },
  {
    number: "07",
    title: "JUDGING & EVALUATION",
    description: "Projects are evaluated by the judging panel.",
    icon: Scale
  },
  {
    number: "08",
    title: "RESULTS & AWARDS",
    description: "Outstanding teams and innovative solutions are recognised.",
    icon: Trophy
  }
];

function Timeline() {
  return (
    <section id="timeline" className="relative py-28 px-6 bg-[#080812] overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute left-1/2 top-40 -translate-x-1/2 w-96 h-96 bg-cyan-500/5 blur-[130px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-cyan-400 mb-6">
            <CalendarDays size={17} />
            <span className="font-mono text-xs tracking-[4px]">YOUR JOURNEY STARTS HERE</span>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            THE ROAD TO
            <span className="block text-cyan-400 mt-3">INNOVATION.</span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6">
            From registration to recognition, follow the stages of the hackathon journey.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/70 via-violet-500/50 to-cyan-400/10 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-14">
            {events.map((event, index) => {
              const Icon = event.icon;
              const right = index % 2 === 0;

              return (
                <div key={event.number} className={`relative flex items-start md:items-center ${right ? "md:flex-row" : "md:flex-row-reverse"}`}>

                  <div className={`hidden md:block w-1/2 ${right ? "pr-16 text-right" : "pl-16 text-left"}`}>
                    <div className="glass rounded-2xl p-7 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 group">
                      <p className="font-mono text-xs text-violet-400 tracking-widest">
                        MILESTONE {event.number}
                      </p>
                      <h3 className="font-heading text-base font-bold mt-3 group-hover:text-cyan-400 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-7 mt-3">
                        {event.description}
                      </p>
                      <p className="font-mono text-xs text-cyan-400 mt-5">
                        DATE: TO BE ANNOUNCED
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#141428] border border-cyan-400/60 flex items-center justify-center text-cyan-400 z-10 shadow-[0_0_18px_rgba(0,245,255,0.15)]">
                    <Icon size={18} />
                  </div>

                  <div className="ml-12 md:hidden glass rounded-2xl p-6 border border-white/10 w-full">
                    <p className="font-mono text-xs text-violet-400 tracking-widest">
                      MILESTONE {event.number}
                    </p>
                    <h3 className="font-heading text-sm font-bold mt-3">
                      {event.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-7 mt-3">
                      {event.description}
                    </p>
                    <p className="font-mono text-xs text-cyan-400 mt-5">
                      DATE: TO BE ANNOUNCED
                    </p>
                  </div>

                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="font-mono text-xs text-gray-500 tracking-widest">
            OFFICIAL DATES AND SCHEDULE WILL BE ANNOUNCED SOON
          </p>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
