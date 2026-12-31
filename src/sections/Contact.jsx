
import { MessageCircle, Send, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#140B2E] py-24 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />

      <div className="absolute left-1/2 top-0 -translate-x-1/2
        w-[500px] h-72 bg-cyan-500/10 blur-[140px] rounded-full
        pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="glass border border-cyan-400/20 rounded-3xl
          p-9 md:p-16 text-center relative overflow-hidden">

          <div className="absolute inset-0
            bg-gradient-to-br from-cyan-400/5 to-violet-500/10" />

          <div className="relative z-10">

            <div className="inline-flex items-center gap-2
              text-cyan-400 font-mono text-xs tracking-[3px]">
              <MessageCircle size={17} />
              STAY CONNECTED
            </div>

            <h2 className="font-heading text-3xl md:text-5xl
              font-bold mt-7 leading-tight">
              LET'S BUILD SOMETHING
              <span className="block text-cyan-400 mt-3">
                EXTRAORDINARY.
              </span>
            </h2>

            <p className="text-[#C9C2E8] max-w-2xl mx-auto
              leading-8 mt-7">
              Have a question, an idea or an opportunity to collaborate?
              Reach out to the DevOps Club team. We'd love to hear from you.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-9">

              <a
                href="https://www.instagram.com/devopsbu?hvrq=MTUyeTNpdDI1bnN2"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4
                  rounded-xl bg-[#FF2BD6] text-white font-bold text-sm
                  hover:shadow-[0_0_25px_rgba(255,43,214,0.4)]
                  transition-all"
              >
                CONTACT THE TEAM <Send size={17} />
              </a>

              <Link
                to="/faq"
                className="inline-flex items-center gap-3 px-7 py-4
                  rounded-xl border border-white/15 text-[#F5F3FF]
                  font-semibold text-sm hover:border-cyan-400/40
                  hover:text-cyan-400 transition-all"
              >
                VIEW FAQs <ArrowUpRight size={17} />
              </Link>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
