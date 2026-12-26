"use client";

import { useEffect, useState } from "react";

const titleChars = Array.from("EUPHORIA '27");
const titleOrigins = [
  [30, -2, 24, -29, 8, -5], [25, 2, 12, -36, 5, 4],
  [20, -2, -5, -38, -2, -4], [15, 2, -19, -32, -5, 3],
  [10, -2, -31, -18, -8, -4], [5, 2, -34, 3, -3, 4],
  [0, -2, -27, 23, 0, -3], [-5, 2, -14, 34, 5, 3],
  [-10, -2, 5, 37, 7, -4], [-15, 2, 21, 30, 3, 4],
  [-20, -2, 33, 15, -4, -3], [-25, 2, 35, -6, -3, 4],
];

function IntroCosmos() {
  return <svg className="intro-cosmos" viewBox="0 0 1000 720" aria-hidden="true">
    <defs>
      <radialGradient id="introAura"><stop stopColor="#fff5d2" stopOpacity=".72"/><stop offset=".08" stopColor="#ffd06f" stopOpacity=".62"/><stop offset=".2" stopColor="#ff8c9e" stopOpacity=".42"/><stop offset=".4" stopColor="#df61dc" stopOpacity=".25"/><stop offset=".68" stopColor="#8b5cff" stopOpacity=".13"/><stop offset="1" stopColor="#321660" stopOpacity="0"/></radialGradient>
      <radialGradient id="introCore"><stop stopColor="#fffdf0"/><stop offset=".12" stopColor="#fff1bd" stopOpacity=".98"/><stop offset=".28" stopColor="#ffc66a" stopOpacity=".82"/><stop offset=".56" stopColor="#ff79a9" stopOpacity=".35"/><stop offset="1" stopColor="#a450f3" stopOpacity="0"/></radialGradient>
      <linearGradient id="introSpiral"><stop stopColor="#fff3c7"/><stop offset=".2" stopColor="#ffbd67"/><stop offset=".45" stopColor="#ff8a9d"/><stop offset=".7" stopColor="#e976da"/><stop offset="1" stopColor="#9a6cff"/></linearGradient>
      <filter id="introBloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="introSparkBloom" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <circle className="intro-portal-aura" cx="500" cy="360" r="330" fill="url(#introAura)"/>
    <ellipse cx="500" cy="360" rx="250" ry="194" fill="none" stroke="url(#introSpiral)" strokeWidth="11" opacity=".12"/>
    <circle cx="500" cy="360" r="104" fill="url(#introCore)"/>
    <g transform="translate(500 360)"><g className="intro-portal-swirl">
      <path d="M0 2 C-13-13-37-4-39 17 C-42 49 5 64 39 40 C78 13 70-47 23-68 C-37-95-108-49-111 18 C-115 105-25 151 57 122 C154 88 174-19 113-99 C40-194-104-178-177-91" fill="none" stroke="url(#introSpiral)" strokeWidth="34" strokeLinecap="round" opacity=".58" filter="url(#introBloom)"/>
      <path d="M0 2 C-13-13-37-4-39 17 C-42 49 5 64 39 40 C78 13 70-47 23-68 C-37-95-108-49-111 18 C-115 105-25 151 57 122 C154 88 174-19 113-99 C40-194-104-178-177-91" fill="none" stroke="url(#introSpiral)" strokeWidth="10" strokeLinecap="round" opacity=".96"/>
      <path d="M0 2 C-13-13-37-4-39 17 C-42 49 5 64 39 40 C78 13 70-47 23-68 C-37-95-108-49-111 18 C-115 105-25 151 57 122 C154 88 174-19 113-99" fill="none" stroke="#fff4cb" strokeWidth="2" strokeLinecap="round" opacity=".94"/>
    </g></g>
    <g transform="translate(500 360)"><g className="intro-dust">
      <circle cx="-194" cy="-72" r="3"/><circle cx="-148" cy="126" r="2.5"/><circle cx="-30" cy="-207" r="2"/><circle cx="80" cy="-164" r="3"/><circle cx="183" cy="-55" r="2.5"/><circle cx="145" cy="122" r="2"/><circle cx="-5" cy="195" r="3"/><circle cx="-118" cy="-125" r="2"/><circle cx="100" cy="74" r="2.5"/>
      <path d="M-205 8l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M165-137l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M70 177l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
    </g></g>
    <circle cx="500" cy="360" r="31" fill="#fff2c9" opacity=".68" filter="url(#introSparkBloom)"/>
    <circle className="intro-star-core" cx="500" cy="360" r="9" fill="#fffdf2"/>
  </svg>;
}

function CosmicArt() {
  return <svg className="cosmic-art" viewBox="0 0 800 800" aria-hidden="true">
    <defs>
      <radialGradient id="mainPlanet" cx="31%" cy="24%" r="78%"><stop stopColor="#fff4c8"/><stop offset=".16" stopColor="#ffc76c"/><stop offset=".38" stopColor="#fa8d78"/><stop offset=".67" stopColor="#c44f9e"/><stop offset="1" stopColor="#34215f"/></radialGradient>
      <radialGradient id="warmMoon" cx="30%" cy="22%" r="78%"><stop stopColor="#fff1bd"/><stop offset=".25" stopColor="#ffad6e"/><stop offset=".62" stopColor="#e65d91"/><stop offset="1" stopColor="#48245f"/></radialGradient>
      <linearGradient id="planetRing"><stop stopColor="#ffbf62"/><stop offset=".48" stopColor="#f879b7"/><stop offset="1" stopColor="#ffa85d"/></linearGradient>
      <linearGradient id="spiralLight"><stop stopColor="#ffc879"/><stop offset=".45" stopColor="#ff8dcb"/><stop offset="1" stopColor="#9b69ff"/></linearGradient>
      <linearGradient id="cityLight" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#ffbd6b" stopOpacity=".85"/><stop offset="1" stopColor="#b83889" stopOpacity=".22"/></linearGradient>
      <filter id="planetBloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
      <clipPath id="mainClip"><circle cx="450" cy="430" r="184"/></clipPath>
    </defs>
    <ellipse cx="450" cy="426" rx="326" ry="270" fill="#a936e7" opacity=".22" filter="url(#planetBloom)"/>
    <ellipse cx="355" cy="360" rx="235" ry="165" fill="#ef459f" opacity=".12" filter="url(#planetBloom)"/>
    <g transform="translate(235 258)"><g className="galaxy-portal">
      <circle r="132" fill="#9d4bff" opacity=".12" filter="url(#planetBloom)"/>
      <circle className="portal-ring-one" r="104" fill="none" stroke="#a76dff" strokeWidth="1.5" opacity=".32"/>
      <circle className="portal-ring-two" r="87" fill="none" stroke="#ffab91" strokeWidth="1" opacity=".28"/>
      <path d="M-6 2 C18-12 48-4 52 18 C57 46 23 67-11 54 C-52 37-60-14-29-48 C7-88 80-78 107-34 C145 28 104 111 36 129 C-50 152-139 82-145-14" fill="none" stroke="url(#spiralLight)" strokeWidth="12" strokeLinecap="round" opacity=".72" filter="url(#softGlow)"/>
      <path d="M-6 2 C18-12 48-4 52 18 C57 46 23 67-11 54 C-52 37-60-14-29-48 C7-88 80-78 107-34 C145 28 104 111 36 129 C-50 152-139 82-145-14" fill="none" stroke="url(#spiralLight)" strokeWidth="4" strokeLinecap="round" opacity=".9"/>
      <path d="M-6 2 C18-12 48-4 52 18 C57 46 23 67-11 54 C-52 37-60-14-29-48 C7-88 80-78 107-34 C145 28 104 111 36 129" fill="none" stroke="#ffdc99" strokeWidth="1.5" strokeLinecap="round" opacity=".88"/>
      <circle r="17" fill="#fff0bc" opacity=".55" filter="url(#softGlow)"/><circle r="5" fill="#fff1c4"/>
    </g></g>
    <g transform="translate(235 258)"><g className="galaxy-particles" fill="#ffe7bd">
      <circle cx="-156" cy="-70" r="3"/><circle cx="-105" cy="130" r="2.4"/><circle cx="24" cy="-151" r="2.5"/><circle cx="139" cy="-48" r="3"/><circle cx="122" cy="106" r="2"/><circle cx="-30" cy="176" r="2.8"/><circle cx="-178" cy="51" r="2"/>
    </g></g>
    <g className="planet-turn">
    <ellipse cx="447" cy="431" rx="286" ry="104" transform="rotate(-22 447 431)" fill="none" stroke="url(#planetRing)" strokeWidth="5" opacity=".55"/>
    <ellipse cx="447" cy="431" rx="254" ry="79" transform="rotate(-22 447 431)" fill="none" stroke="#f7c984" strokeWidth="2" opacity=".38"/>
    <circle cx="450" cy="430" r="184" fill="#f06cae" opacity=".42" filter="url(#planetBloom)"/>
    <circle cx="450" cy="430" r="184" fill="url(#mainPlanet)" stroke="#ffd9a0" strokeOpacity=".58" strokeWidth="2"/>
    <g clipPath="url(#mainClip)" fill="none" strokeLinecap="round"><path d="M230 380 C340 316 470 402 666 325 M235 428 C359 355 485 448 665 376 M244 480 C354 421 498 503 660 435" stroke="#fff0ce" strokeWidth="13" opacity=".12"/><path d="M252 398 C355 339 485 421 650 354 M258 457 C370 387 492 477 651 404" stroke="#8f3e93" strokeWidth="8" opacity=".3"/></g>
    <g transform="rotate(-22 447 431)" fill="none" strokeLinecap="round"><path d="M193 431 A254 79 0 0 0 701 431" stroke="#ff96c3" strokeWidth="14" opacity=".65"/><path d="M199 431 A248 73 0 0 0 695 431" stroke="url(#planetRing)" strokeWidth="5"/></g>
    </g>
    <g className="orbiting-moon"><circle cx="655" cy="202" r="70" fill="#ff8d9e" opacity=".25" filter="url(#planetBloom)"/><circle cx="655" cy="202" r="54" fill="url(#warmMoon)" stroke="#ffd7a0" strokeOpacity=".62" strokeWidth="2"/>
    <ellipse cx="655" cy="202" rx="78" ry="19" transform="rotate(-18 655 202)" fill="none" stroke="#ffbf79" strokeWidth="3" opacity=".7"/></g>
    <path d="M42 643 Q125 590 194 621 T333 608 T476 626 T644 605 T800 625 V800 H42Z" fill="#7a286e" opacity=".22" filter="url(#planetBloom)"/>
    <path d="M42 683h50v-31h15v31h26v-54h12v54h23v-25h26v25h37v-42h13v42h31v-65h14v65h32v-30h20v30h40v-48h14v48h30v-25h23v25h38v-58h13v58h27v-34h22v34h35v-45h12v45h31v-28h18v28h33v-50h13v50h24v-37h15v37h42Z" fill="url(#cityLight)" opacity=".64"/>
    <path d="M42 683h758" stroke="#ffc46d" strokeWidth="2" opacity=".78"/>
    <g fill="#ffe0a1" opacity=".9"><circle cx="122" cy="665" r="2"/><circle cx="286" cy="631" r="2"/><circle cx="419" cy="653" r="2"/><circle cx="565" cy="638" r="2"/><circle cx="731" cy="657" r="2"/></g>
    <g className="home-star-ripple" fill="none" strokeLinecap="round"><circle cx="189" cy="564" r="18" stroke="#fff1c5" strokeWidth="2"/><circle cx="189" cy="564" r="34" stroke="#f6a5df" strokeWidth="1.5"/><circle cx="189" cy="564" r="52" stroke="#9f7cff" strokeWidth="1"/></g>
    <g fill="#fff0b6"><path d="M145 301l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/><path d="M690 600l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M731 305l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/><circle cx="225" cy="202" r="2"/><circle cx="715" cy="365" r="2"/><circle cx="270" cy="617" r="2"/><circle cx="584" cy="655" r="2"/></g>
    <g className="comet-trail" fill="none"><path d="M620 348 Q698 280 772 286" stroke="#f7a3da" strokeWidth="3" opacity=".2"/><path d="M620 348 Q698 280 772 286" stroke="#ffe3ad" strokeWidth="1.5" opacity=".9"/></g>
  </svg>;
}

function Starwalker() {
  return <div className="hero-walker" aria-hidden="true">
    <svg viewBox="0 0 56 128" role="presentation">
      <defs><filter id="walkerGlow"><feGaussianBlur stdDeviation="5"/></filter></defs>
      <path d="M27 49 C13 62 5 85 0 116 C18 103 36 103 54 114 C43 84 39 63 27 49Z" fill="#fff4ea" opacity=".93"/>
      <circle cx="28" cy="35" r="9" fill="#fffaf1"/><path d="M20 46 Q28 41 36 46 L43 72 L14 72Z" fill="#fffaf1"/>
      <path d="M35 52L48 31" stroke="#fffaf1" strokeWidth="4" strokeLinecap="round"/><path d="M20 55L9 70" stroke="#fffaf1" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M47 20l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff2ad" opacity=".8" filter="url(#walkerGlow)" transform="translate(-4 0)"/><path d="M43 20l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff7cf"/>
    </svg>
    <span className="walker-trail"/>
  </div>;
}

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [view, setView] = useState<"home" | "registration">("home");
  const [transition, setTransition] = useState<"" | "home" | "registration">("");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update(); media.addEventListener("change", update);
    if (window.location.hash === "#register") setView("registration");
    return () => media.removeEventListener("change", update);
  }, []);

  function enter() {
    if (reduced) {
      setIntro(false);
      return;
    }
    setIntroLeaving(true);
    window.setTimeout(() => {
      setIntro(false);
      setIntroLeaving(false);
    }, 850);
  }
  function skipIntro() {
    setIntroLeaving(false);
    setIntro(false);
    setTransition("");
  }
  function navigate(to: "home" | "registration") {
    if (view === to || transition) return;
    if (reduced) {
      setView(to); history.pushState(null, "", to === "registration" ? "#register" : "#home"); window.scrollTo(0, 0); return;
    }
    setTransition(to);
    window.setTimeout(() => { setView(to); history.pushState(null, "", to === "registration" ? "#register" : "#home"); window.scrollTo(0, 0); }, 700);
    window.setTimeout(() => setTransition(""), 2000);
  }

  useEffect(() => {
    const pop = () => { setTransition(""); setView(window.location.hash === "#register" ? "registration" : "home"); };
    window.addEventListener("popstate", pop); return () => window.removeEventListener("popstate", pop);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return <>
    {intro && <div className={`intro stars${introLeaving ? " intro-lift" : ""}`} role="dialog" aria-label="Euphoria 27 opening"><IntroCosmos/>
      <button className="intro-skip" onClick={skipIntro}>Skip intro <span aria-hidden="true">↗</span></button>
      <div className="intro-inner"><p className="eyebrow">A college festival • 2027</p><h2 className="intro-title-final" aria-label="Euphoria 27">{titleChars.map((char, i) => { const [x, y, mx, my, nx, ny] = titleOrigins[i]; const gold = char === "'" || char === "2" || char === "7"; return <span aria-hidden="true" className={char === " " ? "title-space" : `title-glyph${gold ? " title-gold" : ""}`} style={{ "--i": i, "--sx": `${x}vw`, "--sy": `${y}vh`, "--mx": `${mx}vw`, "--my": `${my}vh`, "--nx": `${nx}vw`, "--ny": `${ny}vh` } as React.CSSProperties} key={i}>{char}</span>; })}</h2><p className="intro-sub">✦ Cosmic Elysium ✦</p><button className="intro-enter text-button" onClick={enter}>Enter Euphoria <span aria-hidden="true">↗</span></button></div>
    </div>}
    <main>
      {view === "home" ? <section className="hero" id="home"><div className="stars" aria-hidden="true"/><div className="shooting-stars" aria-hidden="true">{Array.from({length: 9}, (_, i) => <i key={i}/>)}</div><div className="hero-portal" aria-hidden="true"><i/><i/><i/><i/></div><Header navigate={navigate}/><div className="cosmos"><CosmicArt/></div><Starwalker/><div className="hero-content"><p className="kicker">A college festival <span>•</span> 2027</p><h1>Euphoria <span>'27</span></h1><p className="theme"><span aria-hidden="true">✦</span> Cosmic Elysium <span aria-hidden="true">✦</span></p><p className="hero-copy">Step into a universe of creativity, connection and celebration.</p><div className="hero-qualities" aria-label="Creativity, connection, and celebration"><span>Creativity</span><i/><span>Connection</span><i/><span>Celebration</span></div></div><div className="hero-bottom"><span><b>✦</b> YOUR JOURNEY STARTS HERE</span><span>COSMIC ELYSIUM <b>·</b> 2027</span></div></section> : <section className="registration stars" id="register"><Header navigate={navigate}/><div className="reg-banner"><p>Euphoria 27</p><h1>Registration</h1><small>Cosmic Elysium ✦</small></div><div className="reg-grid"><div className="reg-intro"><span className="section-index">01 / Registration</span><h2>Find your<br/><em>orbit.</em></h2><p>Choose your section and begin your Euphoria '27 journey.</p></div><div className="form-card"><div className="form-head"><strong>Registration preview</strong><span>Euphoria '27</span></div><form onSubmit={e => e.preventDefault()}><label className="field"><span>Full name</span><input name="name" autoComplete="name" placeholder="Your name"/></label><label className="field"><span>Email</span><input type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label><label className="field"><span>College</span><input name="college" autoComplete="organization" placeholder="Your college"/></label><fieldset><legend>Choose a section</legend><div className="categories">{["LA", "PA", "FA"].map(x => <label key={x}><input type="radio" name="section" value={x}/><span>{x}</span></label>)}</div></fieldset><p className="form-note">Preview only: this form does not submit or transmit information.</p></form></div></div></section>}
    </main>
    <footer><span>Euphoria '27</span><span>Cosmic Elysium ✦</span></footer>
    {transition && <div className="portal" aria-live="polite"><div><small>EUPHORIA 27 · COSMIC ELYSIUM</small><strong>{transition === "registration" ? "Registration" : "Euphoria 27"}</strong></div></div>}
  </>;
}

function Header({ navigate }: { navigate: (to: "home" | "registration") => void }) {
  return <header className="topbar"><button className="brand" onClick={() => navigate("home")} aria-label="Return to Euphoria 27 home"><img className="brand-logo" src="/euphoria-logo.png" alt=""/>EUPHORIA <span>'27</span></button><button className="navlink" onClick={() => navigate("registration")}>Registration <span aria-hidden="true">↗</span></button></header>;
}
