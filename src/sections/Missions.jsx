
import { useState } from "react";
import {
  Search,
  Target,
  Users,
  ArrowUpRight,
  X,
  Clock,
  Layers,
  Code2,
} from "lucide-react";

function Missions() {
  const [search, setSearch] = useState("");
  const [selectedTrack, setSelectedTrack] = useState("All");
  const [selectedMission, setSelectedMission] = useState(null);

  const missions = [
    {
      id: "PS-001",
      title: "AI-Powered Smart Solutions",
      track: "AI & Machine Learning",
      difficulty: "Intermediate",
      description:
        "Explore how artificial intelligence can solve practical problems and improve everyday experiences.",
      details:
        "Design an intelligent solution that uses machine learning or artificial intelligence to address a real-world challenge. Focus on usefulness, responsible AI practices and a clear demonstration of your solution.",
      technologies: ["Python", "Machine Learning", "AI"],
      team: "To be announced",
    },
    {
      id: "PS-002",
      title: "Next-Gen Cloud Infrastructure",
      track: "Cloud & DevOps",
      difficulty: "Advanced",
      description:
        "Explore scalable, reliable and automated infrastructure solutions for modern applications.",
      details:
        "Create a solution that demonstrates modern cloud infrastructure, deployment automation, scalability and reliability. Show how your architecture can support a growing application.",
      technologies: ["Cloud", "Docker", "CI/CD"],
      team: "To be announced",
    },
    {
      id: "PS-003",
      title: "Digital Security Challenge",
      track: "Cybersecurity",
      difficulty: "Advanced",
      description:
        "Develop creative approaches to strengthen digital security and protect sensitive information.",
      details:
        "Develop a defensive cybersecurity solution that improves digital safety, privacy or threat awareness. Demonstrate how your approach can help users or organisations.",
      technologies: ["Cybersecurity", "Networking", "Security"],
      team: "To be announced",
    },
    {
      id: "PS-004",
      title: "Connected Digital Experiences",
      track: "Web & App Development",
      difficulty: "Beginner",
      description:
        "Create useful and accessible digital experiences that address real-world user needs.",
      details:
        "Build a responsive digital product that solves a practical user problem. Prioritise usability, accessibility, clean design and working functionality.",
      technologies: ["React", "JavaScript", "UI/UX"],
      team: "To be announced",
    },
    {
      id: "PS-005",
      title: "Intelligent Automation",
      track: "Automation & Open Innovation",
      difficulty: "Intermediate",
      description:
        "Discover opportunities to automate repetitive processes and build smarter workflows.",
      details:
        "Identify a repetitive or inefficient process and develop an automated workflow that makes it faster, more reliable or easier to manage.",
      technologies: ["Automation", "APIs", "Scripting"],
      team: "To be announced",
    },
  ];

  const tracks = [
    "All",
    "AI & Machine Learning",
    "Cloud & DevOps",
    "Cybersecurity",
    "Web & App Development",
    "Automation & Open Innovation",
  ];

  const filteredMissions = missions.filter((mission) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      mission.title.toLowerCase().includes(searchText) ||
      mission.id.toLowerCase().includes(searchText) ||
      mission.track.toLowerCase().includes(searchText);

    const matchesTrack =
      selectedTrack === "All" || mission.track === selectedTrack;

    return matchesSearch && matchesTrack;
  });

  return (
    <section
      id="missions"
      className="relative py-28 px-6 bg-[#0D0D1B] overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-80 h-80 bg-violet-500/10 blur-[130px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION HEADING */}
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-cyan-400 text-sm tracking-[4px] mb-5">
            CHOOSE YOUR CHALLENGE
          </p>

          <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
            EVERY GREAT IDEA
            <span className="block text-violet-400 mt-3">
              STARTS WITH A PROBLEM.
            </span>
          </h2>

          <p className="text-gray-400 text-lg leading-8 mt-7">
            Explore different technology challenges, discover opportunities
            and find a problem worth solving with your team.
          </p>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="glass rounded-2xl p-5 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, PS ID or technology..."
                className="w-full bg-[#080812] border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value)}
              className="w-full lg:w-80 bg-[#080812] border border-white/10 rounded-xl px-4 py-4 text-gray-300 outline-none focus:border-cyan-400"
            >
              {tracks.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>

          </div>
        </div>

        {/* RESULTS COUNT */}
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-xs text-gray-400 tracking-wider">
            AVAILABLE CHALLENGES
          </p>

          <p className="text-cyan-400 text-sm">
            {filteredMissions.length} RESULTS
          </p>
        </div>

        {/* MISSION CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredMissions.map((mission) => (
            <div
              key={mission.id}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-between items-center mb-7">
                <span className="font-mono text-xs text-cyan-400">
                  {mission.id}
                </span>

                <span className="text-xs text-amber-300 bg-amber-400/10 px-3 py-2 rounded-full">
                  Preview
                </span>
              </div>

              <p className="text-violet-400 text-xs tracking-wider mb-3">
                {mission.track}
              </p>

              <h3 className="font-heading text-lg font-bold leading-7">
                {mission.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mt-4">
                {mission.description}
              </p>

              <div className="flex items-center gap-2 text-gray-500 text-xs mt-6">
                <Users size={15} />
                Team size: {mission.team}
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-xs mt-3">
                <Target size={15} />
                Difficulty: {mission.difficulty}
              </div>

              <button
                onClick={() => setSelectedMission(mission)}
                className="w-full border-t border-white/10 mt-6 pt-5 flex items-center justify-between text-cyan-400 text-sm hover:text-white transition-colors"
              >
                VIEW DETAILS
                <ArrowUpRight size={20} />
              </button>
            </div>
          ))}

        </div>

        {filteredMissions.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl">
            <Target size={35} className="text-cyan-400 mx-auto mb-4" />
            <p className="font-heading">NO CHALLENGES FOUND</p>
            <p className="text-gray-500 text-sm mt-2">
              Try another search or choose a different track.
            </p>
          </div>
        )}

        {/* DETAIL POPUP */}
        {selectedMission && (
          <div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedMission(null)}
          >
            <div
              className="glass border border-cyan-400/30 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-7 md:p-9 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedMission(null)}
                className="absolute top-5 right-5 text-gray-400 hover:text-cyan-400"
                aria-label="Close details"
              >
                <X size={25} />
              </button>

              <p className="font-mono text-cyan-400 text-xs tracking-widest">
                {selectedMission.id}
              </p>

              <p className="text-violet-400 text-xs mt-5">
                {selectedMission.track}
              </p>

              <h2 className="font-heading text-2xl md:text-3xl font-bold mt-3 pr-8">
                {selectedMission.title}
              </h2>

              <div className="flex flex-wrap gap-4 mt-7 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <Users size={16} className="text-cyan-400" />
                  Team size: {selectedMission.team}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={16} className="text-violet-400" />
                  {selectedMission.difficulty}
                </span>
              </div>

              <div className="border-t border-white/10 mt-8 pt-7">
                <h3 className="font-heading text-sm font-bold">
                  CHALLENGE OVERVIEW
                </h3>

                <p className="text-gray-400 text-sm leading-8 mt-4">
                  {selectedMission.details}
                </p>
              </div>

              <div className="border-t border-white/10 mt-7 pt-7">
                <h3 className="font-heading text-sm font-bold flex items-center gap-2">
                  <Code2 size={18} className="text-cyan-400" />
                  SUGGESTED TECHNOLOGIES
                </h3>

                <div className="flex flex-wrap gap-3 mt-5">
                  {selectedMission.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-4 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-amber-300 text-xs mt-8 leading-6">
                This is demonstration content. Official problem statements,
                difficulty levels and rules will be announced by the organisers.
              </p>

            </div>
          </div>
        )}

        <p className="text-center text-gray-500 text-xs mt-9">
          Preview challenges — official problem statements will be published by the organisers.
        </p>

      </div>
    </section>
  );
}

export default Missions;
