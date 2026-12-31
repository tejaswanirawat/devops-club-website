
import { Link } from "react-router-dom";
import { Terminal, ArrowUpRight } from "lucide-react";
const footerLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/#about" },
  { name: "EVENTS", path: "/events" },
  { name: "OUR TEAM", path: "/team" },
  { name: "SPONSORS", path: "/sponsors" },
  { name: "SUPPORT", path: "/faq" },
  { name: "CONTACT", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-cyan-400/20 bg-[#0D0720]">

      {/* Decorative glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2
        w-96 h-64 bg-purple-600/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Branding */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-cyan-400/40
                bg-cyan-400/10 flex items-center justify-center">
                <Terminal size={25} className="text-cyan-400" />
              </div>

              <div>
                <h2 className="font-heading text-xl font-black tracking-[3px]">
                  DEVOPS<span className="text-cyan-400">.</span>
                </h2>
                <p className="text-[9px] tracking-[2px] text-[#C9C2E8]">
                  BENNETT UNIVERSITY
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#C9C2E8]">
              A community of curious minds building, learning and
              exploring the future of technology together.
            </p>

            <a
              href="https://www.instagram.com/devopsbu?hvrq=MTUyeTNpdDI1bnN2"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-sm
                text-[#C9C2E8] hover:text-[#FF2BD6] transition-colors"
            >
              <span className="text-xl font-bold">@</span>
              Follow us on Instagram
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading text-sm tracking-widest text-cyan-300 mb-6">
              QUICK LINKS
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-xs tracking-wider text-[#C9C2E8]
                    hover:text-cyan-300 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* University and admin */}
          <div>
            <h3 className="font-heading text-sm tracking-widest text-cyan-300 mb-6">
              CONNECT
            </h3>

            <p className="text-sm text-[#C9C2E8] leading-7">
              Bennett University
              <br />
              Greater Noida, Uttar Pradesh
            </p>

            <div className="mt-6 border border-purple-400/20
              bg-purple-500/5 rounded-xl p-4">
              <p className="text-xs font-semibold tracking-widest text-purple-300">
                ADMIN PORTAL
              </p>
              <p className="mt-2 text-xs leading-5 text-[#C9C2E8]">
                Club administration access.
              </p>
              <span className="mt-3 inline-block text-[10px]
                tracking-widest text-purple-300/70">
                ACCESS PAGE COMING SOON
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10
          flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-[10px] tracking-wider text-[#9C94BA]">
            © 2026 DEVOPS CLUB · BENNETT UNIVERSITY
          </p>

          <p className="text-[10px] tracking-wider text-[#9C94BA]">
            LEARN. BUILD. SHARE.
          </p>
        </div>

      </div>
    </footer>
  );
}
