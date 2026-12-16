import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Download, Mail, Phone, Linkedin, MapPin, Menu, X, Terminal, Gauge, Users, Layers, Briefcase, GraduationCap, Award, FlaskConical, Code2 } from "lucide-react";

const EMAIL = "shivamsharma300702@gmail.com", GMAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=shivamsharma300702@gmail.com", PHONE = "+91 82889 54760", LINKEDIN = "https://linkedin.com/in/shivam-sharma3007";
const stats = [
  { v: "3.5+", l: "Years of frontend experience", i: Code2 },
  { v: "30%", l: "Faster load via code splitting & lazy loading", i: Gauge },
  { v: "2–4", l: "Developers mentored & coordinated", i: Users },
  { v: "4", l: "Enterprise portals shipped", i: Layers },
];

const skills = [
  ["Frontend", ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap 5", "Responsive Design"]],
  ["State & APIs", ["Redux Toolkit", "REST APIs", "Axios", "Error & Loading States"]],
  ["Backend (Basic)", ["TypeScript", "Node.js", "Django", "MongoDB", "MySQL", "PostgreSQL"]],
  ["Tools", ["Git", "GitHub", "Postman", "Figma", "VS Code", "Agile / Scrum"]],
];

const projects = [
  { n: "01", img: "/projects/dpr.png", name: "DPR — Detailed Progress Report", type: "Project tracking portal", stack: ["React.js", "Django REST", "PostgreSQL"], d: "Portal where teams record, monitor and review progress reports. Built the React frontend, integrated Django REST APIs and implemented role-based access workflows.", c: "from-pink-500/20" },
  { n: "02", img: "/projects/csms.png", name: "Civil Site / Project Management", type: "CSMS · PMS · Lab Tracking", stack: ["React.js", "JavaScript", "REST APIs"], d: "Enterprise workflows for project progress, contractor details, billing summaries, milestones and document tracking across site-management operations.", c: "from-cyan-300/20" },
  { n: "03", img: "/projects/lab-automation.png", name: "Civil Road Lab Automation", type: "Engineering calculations", stack: ["React.js", "IRC:37", "IS 2720"], d: "Automated FWD tests (normalization, delineation, homogeneous sections, remaining life) plus LL/PL, GSA, FSI, MDD, CBR and field density checks against IRC/IS standards.", c: "from-orange-400/20" },
  { n: "04", img: "/projects/hrms.png", name: "HRMS, Invoice & Documents", type: "Business workflows", stack: ["React.js", "REST APIs"], d: "HR management, invoice processing and document management flows built as part of enterprise portal development.", c: "from-purple-400/20" },
];

const jobs = [
  { r: "Senior Frontend Developer", co: "AI Mantra Codepulse", loc: "Gurugram", t: "Jan 2026 — Present", now: true, pts: ["Promoted in Jan 2026; contribute to frontend architecture decisions for enterprise apps.", "Mentor 2–4 developers, review code and keep frontend practices consistent.", "Handle client requirements, quotations and delivery timelines end to end.", "Cut application load time by 30% with lazy loading, code splitting and bundle optimization."] },
  { r: "Frontend Developer", co: "AI Mantra Codepulse", loc: "Gurugram", t: "Jun 2024 — Dec 2025", pts: ["Built responsive React.js interfaces and integrated REST APIs with Axios.", "Delivered 25% faster load times and a 10% gain in project delivery efficiency.", "Took on client communication and project quotations from June 2025."] },
  { r: "Frontend Developer", co: "Omninos Technologies", loc: "Mohali", t: "May 2023 — Jun 2024", pts: ["Built interfaces with React.js and Tailwind CSS.", "Created reusable components and optimized JS/CSS bundles.", "Worked with designers and backend developers on responsive UI."] },
];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease: "easeOut" } } };
const reveal = { variants: fade, initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-60px" } };

function useTyper(words) {
  const [i, setI] = useState(0), [txt, setTxt] = useState(""), [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    const id = setTimeout(() => {
      if (!del && txt === w) return setDel(true);
      if (del && txt === "") { setDel(false); return setI(i + 1); }
      setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1));
    }, !del && txt === w ? 1400 : del ? 35 : 70);
    return () => clearTimeout(id);
  }, [txt, del, i, words]);
  return txt;
}

const B = [[0, 40, 60], [42, 28, 90], [72, 36, 50], [110, 30, 110], [142, 44, 70], [188, 26, 95], [216, 38, 55], [256, 30, 120], [288, 42, 75], [332, 28, 100], [362, 36, 60], [400, 32, 85]];
const Skyline = () => <svg viewBox="0 0 432 130" preserveAspectRatio="none" className="absolute bottom-0 h-36 w-full opacity-90" fill="#0b0214">{B.map(([x, w, h]) => <rect key={x} x={x} y={130 - h} width={w} height={h} />)}</svg>;
const Palm = ({ className }) => <svg viewBox="0 0 130 170" className={className} fill="#0b0214"><path d="M56 170c2-42 4-84 14-126l6 1c-9 40-11 82-10 125z" />{[-170, -130, -90, -50, -10, 25, 155].map(a => <ellipse key={a} cx="96" cy="42" rx="32" ry="5.5" transform={`rotate(${a} 68 42)`} />)}</svg>;

function Counter({ v }) {
  const ref = useRef(null), seen = useInView(ref, { once: true });
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(v), [n, suf] = m ? [parseFloat(m[1]), m[2]] : [0, ""];
  const dec = m && m[1].includes(".") ? 1 : 0, still = !m || suf.startsWith("–");
  const [x, setX] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    let f, t0; const tick = (t) => { t0 ??= t; const p = Math.min((t - t0) / 1200, 1); setX(n * (1 - Math.pow(1 - p, 3))); if (p < 1) f = requestAnimationFrame(tick); };
    f = requestAnimationFrame(tick); return () => cancelAnimationFrame(f);
  }, [seen]);
  return <span ref={ref}>{still ? v : x.toFixed(dec) + suf}</span>;
}

const Title = ({ k, children, side }) => (
  <div className="relative mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
    <span className="pointer-events-none absolute -top-10 right-0 select-none text-[7rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,61,154,.28)] md:text-[10rem]">{k.slice(0, 2)}</span>
    <div className="relative"><p className="kicker mb-3">{k}</p><h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{children}</h2></div>
    {side && <p className="max-w-xs text-sm leading-6 text-slate-400">{side}</p>}
  </div>
);

export default function App() {
  const [open, setOpen] = useState(false), [active, setActive] = useState("home"), [showTop, setShowTop] = useState(false), [boot, setBoot] = useState(true);
  const typed = useTyper(["React interfaces.", "enterprise portals.", "faster web apps.", "clean components."]);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => { const t = setTimeout(() => setBoot(false), 1700); return () => clearTimeout(t); }, []);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Work", "#work"], ["Experience", "#experience"], ["Contact", "#contact"]];

  useEffect(() => {
    const m = (e) => {
      const s = document.documentElement.style; s.setProperty("--x", e.clientX + "px"); s.setProperty("--y", e.clientY + "px");
      const c = e.target.closest?.(".card");
      if (c) { const b = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - b.left + "px"); c.style.setProperty("--my", e.clientY - b.top + "px"); }
    };
    const sc = () => setShowTop(window.scrollY > 700);
    const io = new IntersectionObserver((es) => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach(el => io.observe(el));
    window.addEventListener("pointermove", m); window.addEventListener("scroll", sc, { passive: true });
    return () => { window.removeEventListener("pointermove", m); window.removeEventListener("scroll", sc); io.disconnect(); };
  }, []);

  return <div className="overflow-x-hidden">
    <AnimatePresence>{boot && <motion.div key="boot" exit={{ opacity: 0 }} transition={{ duration: .5 }} className="fixed inset-0 z-[100] grid place-items-center bg-ink px-6 text-center">
      <div className="w-full max-w-sm"><p className="grad text-4xl font-extrabold uppercase sm:text-5xl" style={{ fontFamily: "Unbounded" }}>Shivam Sharma</p><p className="mt-3 font-mono text-[11px] tracking-[.3em] text-slate-400">LOADING PORTFOLIO…</p>
        <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-white/10"><motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.5, ease: "easeInOut" }} className="h-full bg-gradient-to-r from-amber via-neon to-violet" /></div></div>
    </motion.div>}</AnimatePresence>
    <motion.div style={{ scaleX: bar }} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-amber to-neon" />
    <div className="pointer-events-none fixed inset-0 -z-10"><div className="grid-bg absolute inset-0" /><div className="sun absolute left-1/2 top-20 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-[.28] md:h-[40rem] md:w-[40rem]" /><div className="spot absolute inset-0" /><div className="absolute bottom-0 h-48 w-full bg-gradient-to-t from-pink-500/25 to-transparent" /><Skyline /><Palm className="absolute -left-4 bottom-0 h-56 opacity-90 md:h-80" /><Palm className="absolute -right-6 bottom-0 h-44 -scale-x-100 opacity-90 md:h-64" /><div className="absolute -right-40 top-24 h-96 w-96 rounded-full bg-pink-500/10 blur-[120px]" /><div className="absolute -left-40 top-[40rem] h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" /></div>

    <header className="fixed top-0 z-50 w-full border-b border-white/[.07] bg-ink/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#home" className="flex items-center gap-2 font-semibold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber to-neon font-mono text-sm font-bold text-ink">{"</>"}</span>SHIVAM SHARMA<span className="text-neon">.</span></a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => <a key={l} href={h} className={`relative text-sm transition hover:text-neon ${active === h.slice(1) ? "text-neon" : "text-slate-400"}`}>{l}{active === h.slice(1) && <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-neon" />}</a>)}
          <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-neon/50 px-4 py-2 text-xs font-semibold text-neon transition hover:bg-neon hover:text-ink"><Download size={14} /> RESUME</a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="border-t border-white/10 bg-ink px-5 py-3 md:hidden">{links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="block py-3 text-slate-300">{l}</a>)}</div>}
    </header>

    <main>
      <section id="home" className="mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-16 pt-32 md:px-8">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div initial="hidden" animate="show" variants={fade}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/[.06] px-4 py-2 font-mono text-[11px] text-neon"><span className="h-2 w-2 animate-pulse rounded-full bg-neon" />SENIOR FRONTEND DEVELOPER · SINCE JAN 2026</div>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-[-.05em] sm:text-6xl xl:text-[5rem]">Hi, I'm Shivam.<br />I build <span className="grad">{typed}</span><span className="caret text-neon">|</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">3.5+ years crafting React.js applications for enterprise portals — project tracking, billing, document workflows and civil engineering automation. I also mentor a small team and talk to clients directly.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber to-neon px-6 py-3.5 text-sm font-bold text-ink transition hover:shadow-glow">See my work <ArrowUpRight size={17} /></a>
              <a href={GMAIL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm transition hover:border-neon/50 hover:text-neon"><Mail size={16} /> Say hello</a>            </div>
            <p className="mt-10 flex items-center gap-2 font-mono text-xs text-slate-500"><MapPin size={14} className="text-neon" /> Gurugram, Haryana, India</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }} className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-neon/15 via-pink-500/10 to-transparent blur-2xl" />
            <motion.div animate={{ y: [0, -9, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -right-3 -top-6 z-10 hidden items-center gap-2 rounded-xl border border-neon/30 bg-panel/90 px-3 py-2 font-mono text-[11px] text-neon shadow-glow backdrop-blur sm:flex"><Gauge size={14} /> 30% faster load</motion.div>
            <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -left-4 z-10 hidden items-center gap-2 rounded-xl border border-violet/30 bg-panel/90 px-3 py-2 font-mono text-[11px] text-violet backdrop-blur sm:flex"><Users size={14} /> Mentoring 2–4 devs</motion.div>
            <div className="card relative overflow-hidden rounded-2xl shadow-glow ring-1 ring-neon/20">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[.03] px-4 py-3"><i className="h-3 w-3 rounded-full bg-red-400/80" /><i className="h-3 w-3 rounded-full bg-amber/80" /><i className="h-3 w-3 rounded-full bg-neon/80" /><span className="ml-3 font-mono text-[11px] text-slate-500">shivam.config.js</span></div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-7 text-slate-300 md:text-[13px]">
                <span className="text-violet">const</span> <span className="text-amber">shivam</span> = {"{"}{"\n"}
                {"  "}role: <span className="text-neon">"Senior Frontend Developer"</span>,{"\n"}
                {"  "}stack: [<span className="text-neon">"React"</span>, <span className="text-neon">"Redux Toolkit"</span>, <span className="text-neon">"Tailwind"</span>],{"\n"}
                {"  "}experience: <span className="text-amber">3.5</span>, <span className="text-slate-600">// years</span>{"\n"}
                {"  "}mentors: <span className="text-neon">"2–4 developers"</span>,{"\n"}
                {"  "}loadTimeCut: <span className="text-neon">"30%"</span>,{"\n"}
                {"  "}education: [<span className="text-neon">"MBA (IT)"</span>, <span className="text-neon">"B.Tech CSE"</span>],{"\n"}
                {"  "}openToWork: <span className="text-violet">true</span>{"\n"}
                {"}"};
              </pre>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="-rotate-1 scale-105 overflow-hidden border-y border-white/20 bg-gradient-to-r from-amber via-neon to-violet py-3 shadow-glow">
        <div className="marquee flex w-max gap-10 font-mono text-xs font-bold uppercase tracking-widest text-ink">
          {[...Array(2)].map((_, k) => <div key={k} className="flex gap-10">{["React.js", "Redux Toolkit", "JavaScript ES6+", "Tailwind CSS", "REST APIs", "Axios", "Django REST", "PostgreSQL", "Figma", "Git"].map(t => <span key={t}>{t} <span className="text-white">/</span></span>)}</div>)}
        </div>
      </div>

      <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8">
        <Title k="01 / ABOUT" side="Frontend engineering with a product mindset and client-facing ownership.">Code that ships.<br /><span className="text-slate-500">Teams that deliver.</span></Title>
        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div {...reveal} className="card rounded-3xl p-7 md:p-10">
            <p className="text-lg leading-9 text-slate-300">I'm a Senior Frontend Developer with <span className="font-semibold text-neon">3.5+ years</span> of experience building responsive web apps in React.js and modern JavaScript. I work on enterprise portals covering project tracking, reporting, billing, document workflows and civil engineering processes.</p>
            <p className="mt-5 leading-8 text-slate-400">Promoted to Senior in January 2026, I mentor developers, review code, work with backend teams on API logic and handle client requirements, quotations and timelines in an Agile/Scrum setup.</p>
            <div className="mt-8 flex flex-wrap gap-3">{["MBA — IT, LPU (CGPA 6.75)", "B.Tech — CSE (CGPA 7.5)"].map(t => <span key={t} className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-300">{t}</span>)}</div>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ v, l, i: Icon }, k) => <motion.div key={l} {...reveal} transition={{ delay: k * .08 }} className="card rounded-3xl p-6 transition hover:-translate-y-1 hover:border-neon/30"><Icon className="mb-6 text-neon" size={22} /><p className="text-3xl font-bold"><Counter v={v} /></p><p className="mt-2 text-xs leading-5 text-slate-400">{l}</p></motion.div>)}
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 border-y border-white/[.06] bg-white/[.015] py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Title k="02 / TOOLKIT" side="What I use daily, and what I'm comfortable picking up alongside.">Tools I build with.</Title>
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map(([g, items], k) => <motion.div key={g} {...reveal} transition={{ delay: k * .06 }} className="card rounded-2xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neon"><Terminal size={14} />{g}</p>
              <div className="flex flex-wrap gap-2">{items.map(s => <span key={s} className="rounded-lg border border-white/10 bg-white/[.03] px-3 py-1.5 text-sm text-slate-300 transition hover:border-neon/40 hover:text-neon">{s}</span>)}</div>
            </motion.div>)}
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8">
        <Title k="03 / SELECTED WORK" side="Business-facing portals and automation I've built and enhanced.">Projects with purpose.</Title>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map(p => <motion.article key={p.n} {...reveal} className="card group relative overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 hover:border-white/20 md:p-8">
            <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${p.c} to-transparent blur-3xl transition group-hover:scale-125`} />
            {p.img && <div className="relative -mx-7 -mt-7 mb-7 overflow-hidden border-b border-white/10 md:-mx-8 md:-mt-8 md:mb-8"><img src={p.img} alt={p.name + " screenshot"} loading="lazy" onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }} className="aspect-video w-full object-cover object-top transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" /></div>}
            <div className="relative">
              <div className="mb-8 flex items-center justify-between"><span className="font-mono text-xs text-slate-500">MISSION / {p.n}</span>{p.n === "03" ? <FlaskConical className="text-slate-500 group-hover:text-neon" size={20} /> : <ArrowUpRight className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neon" />}</div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-neon">{p.type}</p>
              <h3 className="text-2xl font-semibold">{p.name}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{p.d}</p>
              <div className="mt-6 flex flex-wrap gap-2">{p.stack.map(t => <span key={t} className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-slate-400">{t}</span>)}</div>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-y border-white/[.06] bg-white/[.015] py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Title k="04 / EXPERIENCE" side="From building components to owning delivery.">Where I add value.</Title>
          <div className="relative ml-2 space-y-14 border-l border-white/10 pl-8 md:ml-6 md:pl-12">
            {jobs.map(j => <motion.div key={j.t} {...reveal} className="relative">
              <span className={`absolute -left-[37px] top-2 h-3 w-3 rounded-full md:-left-[53px] ${j.now ? "bg-neon shadow-[0_0_16px_#ff3d9a]" : "bg-slate-600"}`} />
              <div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-semibold">{j.r}</h3>{j.now && <span className="rounded-full border border-neon/20 bg-neon/5 px-3 py-1 font-mono text-[10px] text-neon">CURRENT</span>}</div>
              <p className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500"><Briefcase size={13} />{j.co} · {j.loc} · {j.t}</p>
              <ul className="mt-5 max-w-3xl space-y-3 text-sm leading-7 text-slate-400">{j.pts.map(t => <li key={t} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />{t}</li>)}</ul>
            </motion.div>)}
          </div>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {[["MBA — Information Technology", "Lovely Professional University · 2024–2026 · CGPA 6.75"], ["B.Tech — Computer Science", "Gulzar Group of Institutes · 2020–2024 · CGPA 7.5"]].map(([a, b]) => <div key={a} className="card rounded-2xl p-6"><GraduationCap className="mb-4 text-neon" size={20} /><h3 className="font-semibold">{a}</h3><p className="mt-2 text-xs leading-5 text-slate-500">{b}</p></div>)}
            <div className="card rounded-2xl p-6"><Award className="mb-4 text-violet" size={20} /><h3 className="font-semibold">Certifications</h3><p className="mt-2 text-xs leading-6 text-slate-500">HTML Advanced — Infosys Springboard<br />CSS Basics — HackerRank<br />React Basic — HackerRank</p></div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-neon/20 bg-gradient-to-br from-neon/[.09] via-panel to-pink-500/[.08] p-8 md:p-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-neon/10 blur-[90px]" />
          <div className="relative max-w-3xl">
            <p className="kicker mb-5">05 / CONTACT</p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">Let's build something <span className="glow text-neon">meaningful.</span></h2>
            <p className="mt-6 max-w-xl leading-8 text-slate-400">Open to senior frontend roles and product teams where thoughtful engineering matters. Drop a message — I reply fast.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={GMAIL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber to-neon px-6 py-4 text-sm font-bold text-ink transition hover:shadow-glow"><Mail size={17} /> {EMAIL}</a>              <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm transition hover:border-neon/50 hover:text-neon"><Download size={17} /> Download CV</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-400">
              <a className="inline-flex items-center gap-2 transition hover:text-neon" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a className="inline-flex items-center gap-2 transition hover:text-neon" href={`tel:${PHONE.replace(/\s/g, "")}`}><Phone size={17} /> {PHONE}</a>
            </div>
          </div>
        </div>
      </section>
    </main>

    {showTop && <a href="#home" aria-label="Back to top" className="fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full border border-neon/40 bg-ink/80 text-neon backdrop-blur transition hover:bg-neon hover:text-ink"><ArrowUpRight size={18} className="-rotate-45" /></a>}

    <footer className="border-t border-white/[.07] px-5 py-7 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-slate-600 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Shivam Sharma.</p>
        <a href="#home" className="font-mono transition hover:text-neon">BACK TO TOP ↑</a>
      </div>
    </footer>
  </div>;
}
