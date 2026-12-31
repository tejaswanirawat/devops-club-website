
import { useState } from "react";

const members = [
  {
    name: "Saksham Bharti",
    role: "President",
    area: "Club leadership",
    photo: "/images/saksham-bharti.png",
    note: "Personal note from Saksham will be added here.",
  },
  {
    name: "Arpanel Franklin",
    role: "Tech Head",
    area: "Technical leadership",
    photo: "/images/arpanel-franklin.png",
    note: "Personal note from Arpanel will be added here.",
  },
];

const initials = (n) => n.split(" ").map((w) => w[0]).join("");

export default function TeamHologram() {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState({});
  const m = members[active];
  const num = String(active + 1).padStart(2, "0");

  return (
    <section className="th">
       <div className="th-heading">
  <div className="th-system">
    <span className="th-dot" />
    DEVOPS // PERSONNEL DATABASE
    <span className="th-online">SYSTEM ONLINE</span>
  </div>

  <h2>MEET THE <span>MINDS.</span></h2>

  <p>
    The people building, leading and shaping the DevOps Club community.
  </p>

  <p className="th-instruction">
    Select a personnel identity to initialise holographic projection.
  </p>
</div> 
      <style>{css}</style>

      {/* GLITCH BACKGROUND */}
      <div className="th-background" aria-hidden="true">
        <div className="th-grid" />
        <div className="th-scanlines" />
        <div className="th-glitch-line line-one" />
        <div className="th-glitch-line line-two" />
        <div className="th-glitch-line line-three" />
        <div className="th-glitch-line line-four" />
        <div className="th-glow glow-one" />
        <div className="th-glow glow-two" />
        <div className="th-glow glow-three" />
      </div>

      <div className="th-stage">
        <div className="th-float">
          <article className="th-card" key={m.name} aria-live="polite">
            <div className="th-inner">
              <header>
                <span className="th-num">{num}</span>
                <div>
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                </div>
              </header>

              <div className="th-photo">
                {failed[m.photo] ? (
                  <span>{initials(m.name)}</span>
                ) : (
                  <img
                    src={m.photo}
                    alt={m.name}
                    onError={() =>
                      setFailed((f) => ({ ...f, [m.photo]: true }))
                    }
                  />
                )}
                <em>{m.area}</em>
              </div>

              <div className="th-note">
                <h4>A note from {m.name.split(" ")[0]}</h4>
                <p>{m.note}</p>
              </div>
            </div>
          </article>
        </div>

        <div className="th-beam" />

        <svg className="th-base" viewBox="-200 -62 400 124" aria-hidden="true">
          <defs>
            <radialGradient id="th-core">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset=".25" stopColor="#7ee9ff" />
              <stop offset="1" stopColor="#38e1ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g transform="scale(1 .3)" fill="none" stroke="#38e1ff">
            <circle r="194" strokeWidth="1.5" opacity=".6" />
            <circle className="spin" r="180" strokeWidth="10" strokeDasharray="90 14 30 14 4 14" />
            <circle className="spin rev" r="158" strokeWidth="8" strokeDasharray="2 7" opacity=".7" />
            <circle r="138" strokeWidth="2" />
            <circle className="spin" r="116" strokeWidth="14" strokeDasharray="120 62" opacity=".45" />
            <circle className="spin rev" r="92" strokeWidth="3" strokeDasharray="40 8 6 8" />
            <circle r="68" strokeWidth="6" stroke="#dffaff" />
            <circle r="48" strokeWidth="2" />
            <circle r="80" stroke="none" fill="url(#th-core)" />
          </g>
        </svg>
      </div>

      <nav className="th-list" aria-label="Team members">
        {members.map((p, i) => (
          <button
            key={p.name}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <b>{initials(p.name)}</b>
            <span>
              {p.name}
              <small>{p.role}</small>
            </span>
          </button>
        ))}
      </nav>
    </section>
  );
}

const css = `
.th {
  --c: #38e1ff;
  --white: #effcff;
  --bg: #07152d;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
  justify-content: center;
  align-items: center;
  padding: 65px 20px;
  color: var(--white);
  background: #061329;
  min-height: 650px;
}

.th * {
  box-sizing: border-box;
  margin: 0;
}

/* BACKGROUND LAYERS */
.th-background {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 45%, #123d664d, transparent 55%),
    linear-gradient(135deg, #061329, #071a36 50%, #040d20);
}

.th-grid {
  position: absolute;
  inset: 0;
  opacity: .19;
  background-image:
    linear-gradient(#38e1ff25 1px, transparent 1px),
    linear-gradient(90deg, #38e1ff25 1px, transparent 1px);
  background-size: 55px 55px;
  mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
}

.th-scanlines {
  position: absolute;
  inset: 0;
  opacity: .2;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 3px,
    #b9f8ff18 4px,
    transparent 5px
  );
  animation: th-scan 9s linear infinite;
}

.th-glitch-line {
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, transparent, #38e1ff, #ffffff, transparent);
  box-shadow: 0 0 12px #38e1ff, 0 0 24px #38e1ff;
  opacity: 0;
  animation: th-glitch 6s steps(1) infinite;
}

.line-one {
  top: 19%;
  width: 42%;
  left: -5%;
}

.line-two {
  top: 38%;
  width: 35%;
  right: -4%;
  animation-delay: 1.4s;
}

.line-three {
  top: 70%;
  width: 55%;
  left: 30%;
  animation-delay: 3s;
}

.line-four {
  top: 85%;
  width: 30%;
  left: 4%;
  animation-delay: 4.3s;
}

.th-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(95px);
  animation: th-glow-move 9s ease-in-out infinite alternate;
}

.glow-one {
  width: 280px;
  height: 280px;
  background: #008cff;
  opacity: .16;
  top: 10%;
  left: -100px;
}

.glow-two {
  width: 320px;
  height: 320px;
  background: #00eaff;
  opacity: .13;
  bottom: -140px;
  right: -70px;
  animation-delay: 2s;
}

.glow-three {
  width: 180px;
  height: 180px;
  background: #dffaff;
  opacity: .07;
  top: 45%;
  left: 45%;
  animation-delay: 4s;
}

/* HOLOGRAM */
.th-stage {
  position: relative;
  z-index: 2;
  width: min(360px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.th-float {
  width: 100%;
  animation: th-float 5s ease-in-out infinite;
  filter:
    drop-shadow(0 0 8px #38e1ff)
    drop-shadow(0 0 22px #38e1ff99)
    drop-shadow(0 0 45px #168dff55);
  position: relative;
  z-index: 1;
}

.th-card,
.th-inner {
  clip-path: polygon(
    28px 0,70% 0,calc(70% + 12px) 10px,100% 10px,
    100% calc(100% - 28px),calc(100% - 28px) 100%,
    30% 100%,calc(30% - 12px) calc(100% - 10px),
    0 calc(100% - 10px),0 28px
  );
}

.th-card {
  position: relative;
  animation: th-in .5s ease-out;
}

.th-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #ffffff, #38e1ff, #008cff);
  pointer-events: none;
  clip-path: polygon(
    evenodd,
    28px 0,70% 0,calc(70% + 12px) 10px,100% 10px,
    100% calc(100% - 28px),calc(100% - 28px) 100%,
    30% 100%,calc(30% - 12px) calc(100% - 10px),
    0 calc(100% - 10px),0 28px,
    28px 0,29px 2px,2px 29px,
    2px calc(100% - 12px),
    calc(30% - 11px) calc(100% - 12px),
    calc(30% + 1px) calc(100% - 2px),
    calc(100% - 29px) calc(100% - 2px),
    calc(100% - 2px) calc(100% - 29px),
    calc(100% - 2px) 12px,
    calc(70% + 11px) 12px,
    calc(70% - 1px) 2px,29px 2px
  );
}

.th-inner {
  background: linear-gradient(160deg, #12386bd9, #061229ed);
  backdrop-filter: blur(8px);
  padding: 24px 18px 28px;
}

.th header {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 14px;
}

.th-num {
  width: 52px;
  height: 52px;
  flex: none;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #ffffff, #38e1ff);
  color: #061329;
  font: 800 18px Orbitron, sans-serif;
  clip-path: polygon(50% 0,100% 50%,50% 100%,0 50%);
  box-shadow: 0 0 18px #38e1ff;
}

.th h3 {
  font: 700 20px Orbitron, sans-serif;
  color: #ffffff;
  text-shadow: 0 0 6px #ffffff, 0 0 14px #38e1ff, 0 0 28px #168dff;
}

.th header p {
  color: #a9f5ff;
  font-weight: 600;
  text-shadow: 0 0 12px #38e1ff;
}

.th-photo {
  position: relative;
  aspect-ratio: 4/4.2;
  border: 1px solid #a8f6ff;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    linear-gradient(#38e1ff12, #168dff18),
    repeating-linear-gradient(#38e1ff14 0 2px, transparent 2px 6px);
  box-shadow: inset 0 0 25px #38e1ff22, 0 0 16px #38e1ff66;
}

.th-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  inset: 0;
}

.th-photo span {
  font: 800 64px Orbitron, sans-serif;
  color: white;
  text-shadow: 0 0 12px #38e1ff, 0 0 30px #168dff;
}

.th-photo em {
  position: absolute;
  left: 0;
  bottom: 0;
  background: linear-gradient(90deg, #38e1ff, #c9faff);
  color: #061329;
  font-style: normal;
  font-weight: 700;
  font-size: 12px;
  padding: 5px 18px 5px 10px;
  clip-path: polygon(0 0,calc(100% - 12px) 0,100% 100%,0 100%);
}

.th-note {
  margin-top: 14px;
  border-left: 3px solid #38e1ff;
  background: linear-gradient(90deg, #38e1ff20, #168dff0b);
  padding: 12px 14px;
  box-shadow: inset 8px 0 20px #38e1ff0a;
}

.th-note h4 {
  font-size: 13px;
  color: #a9f5ff;
  margin-bottom: 6px;
  text-shadow: 0 0 10px #38e1ff;
}

.th-note p {
  line-height: 1.6;
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  text-shadow: 0 0 8px #38e1ff55;
}

/* PROJECTION BEAM */
.th-beam {
  width: 100%;
  height: 120px;
  margin-top: -20px;
  margin-bottom: -62px;
  pointer-events: none;
  background: repeating-conic-gradient(
    from -60deg at 50% 100%,
    #38e1ff55 0 4deg,
    transparent 7deg 13deg
  );
  -webkit-mask: radial-gradient(ellipse at 50% 100%, #000, transparent 70%);
  mask: radial-gradient(ellipse at 50% 100%, #000, transparent 70%);
}

.th-base {
  width: 118%;
  flex: none;
  overflow: visible;
  filter:
    drop-shadow(0 0 6px #38e1ff)
    drop-shadow(0 0 20px #168dff);
}

.th-base .spin {
  animation: th-spin 24s linear infinite;
}

.th-base .rev {
  animation-direction: reverse;
  animation-duration: 16s;
}

/* MEMBER SELECTORS */
.th-list {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: min(300px, 100%);
}

.th-list button {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 14px;
  text-align: left;
  color: inherit;
  font: inherit;
  font-weight: 700;
  background: #38e1ff0a;
  border: 1px solid #38e1ff55;
  cursor: pointer;
  clip-path: polygon(
    14px 0,100% 0,100% calc(100% - 14px),
    calc(100% - 14px) 100%,0 100%,0 14px
  );
  transition: background .3s, filter .3s, transform .3s;
  backdrop-filter: blur(8px);
}

.th-list button:hover {
  background: #38e1ff22;
  filter: drop-shadow(0 0 10px #38e1ff);
  transform: translateX(-5px);
}

.th-list button[aria-pressed=true] {
  background: linear-gradient(100deg, #38e1ff38, #168dff18);
  border-color: #dffaff;
  filter: drop-shadow(0 0 12px #38e1ff);
}

.th-list button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -5px;
}

.th-list b {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 1px solid #a9f5ff;
  color: #ffffff;
  box-shadow: inset 0 0 12px #38e1ff33, 0 0 10px #38e1ff66;
}

.th-list small {
  display: block;
  color: #a9f5ff;
  margin-top: 4px;
  text-shadow: 0 0 8px #38e1ff;
}

.th h3,
.th h4,
.th header p,
.th-note p,
.th-photo > span,
.th-list span,
.th-list b {
  text-shadow: 0 0 5px #38e1ffb3;
}

/* ANIMATIONS */
@keyframes th-spin {
  to { transform: rotate(360deg); }
}

@keyframes th-float {
  50% { translate: 0 -10px; }
}

@keyframes th-in {
  from { opacity: 0; transform: scaleY(.05); }
}

@keyframes th-scan {
  from { transform: translateY(-30px); }
  to { transform: translateY(30px); }
}

@keyframes th-glitch {
  0%, 88%, 100% {
    opacity: 0;
    transform: translateX(0) scaleX(.4);
  }
  90% {
    opacity: .8;
    transform: translateX(20px) scaleX(1);
  }
  92% {
    opacity: .4;
    transform: translateX(-35px) scaleX(.7);
  }
  94% {
    opacity: .9;
    transform: translateX(10px) scaleX(1.1);
  }
  96% { opacity: 0; }
}

@keyframes th-glow-move {
  from { transform: translate3d(-15px, 0, 0); }
  to { transform: translate3d(25px, -25px, 0); }
}

@media (max-width: 650px) {
  .th {
    gap: 30px;
    padding: 45px 16px;
  }

  .th-list {
    width: min(360px, 100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .th *,
  .th-background * {
    animation: none !important;
    transition: none !important;
  }
}
  /* ORBITRON TYPOGRAPHY — TEAM HEADING */

.th-heading {
  width: 100%;
  position: relative;
  z-index: 3;
  text-align: center;
  margin-bottom: 5px;
  font-family: "Orbitron", sans-serif;
}

.th-system {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-family: "Orbitron", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #a9f5ff;
  text-shadow: 0 0 8px #38e1ff, 0 0 18px #168dff;
}

.th-online {
  color: #fff;
  font-family: "Orbitron", sans-serif;
  text-shadow: 0 0 10px #fff, 0 0 18px #38e1ff;
}

.th-heading h2 {
  margin-top: 22px;
  font-family: "Orbitron", sans-serif;
  font-size: clamp(30px, 5vw, 54px);
  font-weight: 800;
  letter-spacing: 2px;
  color: #fff;
  text-shadow: 0 0 10px #fff, 0 0 25px #38e1ff;
}

.th-heading h2 span {
  color: #38e1ff;
  text-shadow: 0 0 12px #38e1ff, 0 0 30px #168dff;
}

.th-heading > p {
  margin-top: 12px;
  color: #d8f7ff;
  font-family: "Orbitron", sans-serif;
  font-size: 12px;
  line-height: 1.9;
  letter-spacing: .5px;
}

.th-heading .th-instruction {
  color: #8deaff;
  font-family: "Orbitron", sans-serif;
  font-size: 10px;
  letter-spacing: 1px;
  text-shadow: 0 0 8px #38e1ff;
}
`;
