
import { useState } from "react";
import {
  Plus,
  Minus,
  HelpCircle,
  Search,
  MessageCircle,
  Send,
  Sparkles
} from "lucide-react";

const questions = [
  {
    category: "GENERAL",
    question: "What is this hackathon about?",
    answer: "It is the flagship hackathon initiative of DevOps Club at Bennett University, bringing students together to collaborate, innovate and develop solutions to real-world challenges."
  },
  {
    category: "GENERAL",
    question: "Who is organising this event?",
    answer: "The event is organised by DevOps Club at Bennett University."
  },
  {
    category: "ELIGIBILITY",
    question: "Who can participate?",
    answer: "Participation is currently planned for Bennett University students. Further eligibility details will be announced officially."
  },
  {
    category: "ELIGIBILITY",
    question: "Can beginners participate?",
    answer: "Students with different technical skill levels are welcome to explore the event. Final participation guidelines will be shared in the official rules."
  },
  {
    category: "TEAMS",
    question: "Can I participate individually?",
    answer: "The individual and team participation rules have not yet been finalised. Please check the official announcement for updates."
  },
  {
    category: "TEAMS",
    question: "What is the maximum team size?",
    answer: "The maximum team size is yet to be announced."
  },
  {
    category: "REGISTRATION",
    question: "How do I register?",
    answer: "Use the Register option on this website when registrations open. Registration instructions and eligibility verification details will be provided."
  },
  {
    category: "REGISTRATION",
    question: "Is there a registration fee?",
    answer: "The registration fee has not yet been announced."
  },
  {
    category: "EVENT",
    question: "Will the hackathon be online or offline?",
    answer: "The hackathon is planned as an offline event at Bennett University."
  },
  {
    category: "EVENT",
    question: "When will the hackathon take place?",
    answer: "The official dates and duration are yet to be announced."
  },
  {
    category: "EVENT",
    question: "Will prizes be awarded?",
    answer: "Prize categories and rewards will be announced in the official event updates."
  }
];

const categories = ["ALL", "GENERAL", "ELIGIBILITY", "TEAMS", "REGISTRATION", "EVENT"];

function FAQ() {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", question: "" });
  const [submitted, setSubmitted] = useState(false);

  const filteredQuestions = questions.filter((item) => {
    const matchesCategory = activeCategory === "ALL" || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.question.trim()) return;

    setSubmitted(true);
    setForm({ name: "", email: "", question: "" });
  }

  return (
    <section id="faq" className="relative py-28 px-6 bg-[#080812] overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="absolute right-0 top-20 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-cyan-400 mb-6">
            <HelpCircle size={18} />
            <span className="font-mono text-xs tracking-[4px]">GOT QUESTIONS?</span>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            WE HAVE
            <span className="block text-cyan-400 mt-3">ANSWERS.</span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6">
            Everything you need to know before beginning your hackathon journey.
          </p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={19} />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setActiveQuestion(-1);
            }}
            placeholder="Search your question..."
            className="w-full glass border border-white/10 rounded-xl pl-14 pr-5 py-4 text-sm text-white outline-none focus:border-cyan-400/50"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-7">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setActiveQuestion(-1);
              }}
              className={`shrink-0 px-4 py-2.5 rounded-lg font-mono text-[10px] tracking-widest transition-all ${
                activeCategory === category
                  ? "bg-cyan-400 text-black"
                  : "glass text-gray-400 hover:text-cyan-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, index) => (
              <div key={item.question} className="glass rounded-xl border border-white/10 overflow-hidden hover:border-cyan-400/30 transition-colors">
                <button
                  onClick={() => setActiveQuestion(activeQuestion === index ? -1 : index)}
                  className="w-full flex items-center justify-between gap-5 p-5 md:p-6 text-left"
                >
                  <div>
                    <span className="font-mono text-[9px] text-violet-400 tracking-widest">
                      {item.category}
                    </span>
                    <h3 className="text-sm md:text-base font-semibold mt-2">
                      {item.question}
                    </h3>
                  </div>

                  <span className="shrink-0 text-cyan-400">
                    {activeQuestion === index ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>

                {activeQuestion === index && (
                  <div className="px-5 md:px-6 pb-6">
                    <div className="border-t border-white/10 pt-5">
                      <p className="text-gray-400 text-sm leading-7">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="glass rounded-xl p-10 text-center">
              <Search size={28} className="mx-auto text-gray-500" />
              <p className="text-gray-400 mt-4">No matching questions found.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("ALL");
                  setActiveQuestion(0);
                }}
                className="text-cyan-400 text-sm mt-4"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        <div className="mt-16 glass rounded-2xl border border-violet-400/20 p-7 md:p-10">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-12 h-12 rounded-xl bg-violet-400/10 text-violet-400 flex items-center justify-center">
              <MessageCircle size={23} />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold">STILL HAVE QUESTIONS?</h3>
              <p className="text-gray-500 text-xs mt-1">Send us your query.</p>
            </div>
          </div>

          {submitted ? (
            <div className="rounded-xl bg-cyan-400/5 border border-cyan-400/20 p-6 text-center">
              <Sparkles className="mx-auto text-cyan-400" size={25} />
              <p className="text-cyan-400 font-semibold mt-3">Thank you for your question!</p>
              <p className="text-gray-500 text-xs mt-2">
                This is currently a frontend demo. Your question has not been sent to the organisers.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-cyan-400 text-sm mt-4"
              >
                Ask another question
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="w-full glass rounded-xl border border-white/10 px-5 py-4 text-sm outline-none focus:border-cyan-400/50"
                />
                <input
                  type="email"
                  placeholder="Email address (optional)"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="w-full glass rounded-xl border border-white/10 px-5 py-4 text-sm outline-none focus:border-cyan-400/50"
                />
              </div>

              <textarea
                required
                rows="4"
                placeholder="Write your question here..."
                value={form.question}
                onChange={(event) => setForm({ ...form, question: event.target.value })}
                className="w-full glass rounded-xl border border-white/10 px-5 py-4 text-sm outline-none resize-none focus:border-cyan-400/50"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-3 px-7 py-4 bg-cyan-400 text-black rounded-xl font-bold text-sm hover:bg-cyan-300 transition-all"
              >
                SUBMIT QUESTION <Send size={17} />
              </button>

              <p className="text-gray-600 text-[10px]">
                Frontend demonstration only. No information is transmitted or stored.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
