
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Terminal } from "lucide-react";

const navigationLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/#about" },
  { name: "EVENTS", path: "/events" },
  { name: "TRACKS", path: "/tracks" },
  { name: "OUR TEAM", path: "/team" },
  { name: "SPONSORS", path: "/sponsors" },
  { name: "SUPPORT", path: "/faq" },
  { name: "CONTACT", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/#about") return location.pathname === "/" && location.hash === "#about";
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-4">
      <div className="max-w-[1500px] mx-auto">

        <div className="relative flex items-center justify-between gap-5
          px-5 md:px-7 py-4 rounded-2xl
          bg-[#140B2E]/95 border border-cyan-400/25
          backdrop-blur-2xl
          shadow-[0_5px_35px_rgba(0,0,0,0.4)]">

          <div className="absolute top-0 left-[10%] w-[80%] h-px
            bg-gradient-to-r from-transparent via-cyan-400 to-transparent
            opacity-80" />

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="w-11 h-11 rounded-xl
              border border-cyan-400/40 bg-cyan-400/10
              flex items-center justify-center
              group-hover:shadow-[0_0_22px_rgba(0,240,255,0.45)]
              group-hover:border-cyan-300 transition-all duration-300"
            >
              <Terminal className="text-cyan-400" size={24} />
            </div>

            <div>
              <h2 className="font-heading text-lg font-black
                tracking-[3px] text-white">
                DEVOPS<span className="text-cyan-400">.</span>
              </h2>
              <p className="text-[8px] tracking-[2px] text-[#C9C2E8]">
                BENNETT UNIVERSITY
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden xl:flex items-center gap-5">
            {navigationLinks.map((link) => {
              const active = isActive(link.path);

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`group relative text-[10px] font-semibold
                    tracking-[1.3px] py-2 transition-all duration-300
                    ${
                      active
                        ? "text-cyan-300"
                        : "text-[#C9C2E8] hover:text-white"
                    }`}
                >
                  {link.name}

                  <span className={`absolute bottom-0 left-0 h-px
                    bg-cyan-400 transition-all duration-300
                    ${active
                      ? "w-full shadow-[0_0_8px_#00F0FF]"
                      : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden p-2 text-cyan-400
              border border-cyan-400/30 rounded-lg
              hover:bg-cyan-400/10 transition-all"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="xl:hidden mt-3 rounded-2xl
            border border-cyan-400/25
            bg-[#140B2E]/95 backdrop-blur-2xl
            p-5 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">

            <div className="grid grid-cols-2 gap-2">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-4 rounded-lg text-xs
                    tracking-widest transition-all
                    ${
                      isActive(link.path)
                        ? "text-cyan-300 bg-cyan-400/10"
                        : "text-[#C9C2E8] hover:text-cyan-300 hover:bg-white/5"
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
