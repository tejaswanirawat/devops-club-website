
import { useEffect, useRef, useState } from "react";
import { Users, Layers, Target, Trophy, Activity } from "lucide-react";

function Stats() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const statistics = [
    {
      icon: <Users size={27} />,
      value: "TBA",
      label: "PARTICIPANTS",
      description: "Innovators coming together",
    },
    {
      icon: <Layers size={27} />,
      value: "TBA",
      label: "TEAMS",
      description: "Ideas built through teamwork",
    },
    {
      icon: <Target size={27} />,
      value: "TBA",
      label: "MISSIONS",
      description: "Challenges waiting to be solved",
    },
    {
      icon: <Trophy size={27} />,
      value: "TBA",
      label: "PRIZE POOL",
      description: "Rewards for outstanding ideas",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 px-6 bg-[#0D0D1B] overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid opacity-40" />

      <div className="absolute top-10 left-1/4 w-72 h-72 bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-violet-500/10 blur-[130px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 text-cyan-400 mb-6">
            <Activity size={17} />
            <p className="font-mono text-xs tracking-[4px]">
              THE NUMBERS BEHIND THE INNOVATION
            </p>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            BIG IDEAS.
            <span className="block text-violet-400 mt-3">
              BIGGER IMPACT.
            </span>
          </h2>

          <p className="text-gray-400 text-base md:text-lg leading-8 mt-6">
            A community of curious minds, creative thinkers and
            problem-solvers coming together to build something meaningful.
          </p>

        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {statistics.map((stat, index) => (
            <div
              key={stat.label}
              className={`glass rounded-2xl p-8 text-center border border-white/10 group hover:border-cyan-400/50 hover:-translate-y-2 transition-all duration-500 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >

              <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400/20 group-hover:scale-110 transition-all duration-300">
                {stat.icon}
              </div>

              <h3 className="font-heading text-4xl font-bold neon-text mt-7">
                {visible ? stat.value : "--"}
              </h3>

              <p className="font-mono text-xs tracking-[2px] text-gray-300 mt-4">
                {stat.label}
              </p>

              <p className="text-gray-500 text-xs mt-3">
                {stat.description}
              </p>

              <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mt-7 rounded-full opacity-70 group-hover:w-24 transition-all duration-300" />

            </div>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="text-center mt-14">
          <p className="font-mono text-xs text-gray-500 tracking-widest">
            OFFICIAL EVENT STATISTICS WILL BE UPDATED SOON
          </p>
        </div>

      </div>
    </section>
  );
}

export default Stats;
