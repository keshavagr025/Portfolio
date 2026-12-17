import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ArrowUpRight, GitMerge, Github, ExternalLink, Eye, Sun, Moon } from 'lucide-react';

const PROJECTS = [
  {
    title: 'IntelliHire AI (ReadyBoss)',
    subtitle: 'ATS Scoring & Candidate Screening · 13+ APIs',
    description:
      'Constructed a candidate screening platform connecting 13+ APIs for ATS scoring, skill-gap detection, and career roadmap generation. Runner-up at Hacksagon 2025 among 600+ teams.',
    image: '/image/project_intellihire.png',
    github: 'https://github.com/keshavagr025/HireBuddy',
    live: 'https://hirebuddy-readyboss.onrender.com/',
    tags: ['MERN', 'OpenAI', 'Claude', 'ATS Scoring'],
    span: 'md:col-span-5',
  },
  {
    title: 'SayCheese.ai',
    subtitle: 'AI Vision & Smart Photo Capture',
    description:
      'AI-powered photography and instant smart photo capture platform featuring intelligent scene detection, automated filter recommendation, and facial expression analysis.',
    image: '/image/project_saycheese.png',
    github: 'https://github.com/keshavagr025/sayCheese.ai',
    live: 'https://saycheeseai.vercel.app/',
    tags: ['React', 'Node.js', 'AI Vision', 'Python'],
    span: 'md:col-span-7',
  },
  {
    title: 'CortexCraft AI',
    subtitle: 'AI Mock Interview & Live Collaboration',
    description:
      'Architected an AI mock interview platform using Groq (Llama 3.3), raising candidate shortlist rates by 25% and enabling live collaboration for 50+ concurrent users.',
    image: '/image/project_cortexcraft.png',
    github: 'https://github.com/keshavagr025/class-topper',
    live: 'https://class-topper-web.onrender.com/',
    tags: ['MERN', 'FastAPI', 'Groq', 'Socket.IO'],
    span: 'md:col-span-7',
  },
  {
    title: 'Mārg-Drishti',
    subtitle: 'YOLOv8 Road Distress & Pothole Segmentation',
    description:
      'Real-time road distress and pothole segmentation system using fine-tuned YOLOv8 on dashcam feeds—auto-geotags GPS coordinates, estimates damage severity, and dispatches automated maintenance tickets.',
    image: '/image/project_margdrishti.jpg',
    github: 'https://github.com/keshavagr025/Pothole-Detection',
    live: 'https://pothole-detection-pi-lovat.vercel.app/',
    tags: ['Python', 'YOLOv8', 'FastAPI', 'React', 'Leaflet GPS'],
    span: 'md:col-span-5',
  },
  {
    title: 'Talkie-Walkie',
    subtitle: 'Low-Latency Real-Time Chat',
    description:
      'Full-featured real-time chat platform with instant messaging, active user presence tracking, media sharing, and custom Web Audio synthesis feedback.',
    image: '/image/project_chat.png',
    github: 'https://github.com/keshavagr025/Chat-App',
    live: 'https://chat-app-live.onrender.com/',
    tags: ['React', 'Socket.IO', 'MongoDB', 'Web Audio'],
    span: 'md:col-span-6',
  },
  {
    title: 'AppointToDoctor ~ Wellora',
    subtitle: 'Full-Stack Healthcare & Payments',
    description:
      'Healthcare platform enabling patients to find doctors, schedule appointments, process digital payments via Razorpay, and access medical records.',
    image: '/image/project_appointdoctor.png',
    github: 'https://github.com/keshavagr025/AppointToDoctor',
    live: 'https://appoint-to-doctor.vercel.app/',
    tags: ['MERN', 'Razorpay', 'JWT', 'Tailwind'],
    span: 'md:col-span-6',
  },
];

const ADVENTURES = [
  {
    role: 'Open Source Contributor',
    org: 'Kestra (kestra-io/kestra)',
    period: '2026',
    detail: 'Reported core TruthUtils.isFalsy(null) assertion evaluation bug (Issue #20311) & authored PRs.',
    url: 'https://github.com/kestra-io/kestra/issues/20311',
  },
  {
    role: 'Open Source Contributor',
    org: 'C2SI — ImageLab (c2siorg/ImageLab)',
    period: 'Open Source',
    detail: 'Contributed to C2SI’s interactive image processing platform (Java/JavaFX, OpenCV, Blockly).',
    url: 'https://github.com/c2siorg/ImageLab/pulls?q=is%3Apr+author%3Akeshavagr025',
  },
  {
    role: 'Open Source Contributor',
    org: 'The Mifos Initiative (openMF/mcp-mifosx-self-service & community-app)',
    period: 'Nov 2025 – Present',
    detail: 'PR #24 (modular refactor), PR #19 (CI/CD speed), PR #7, plus contributions to openMF/community-app.',
    url: 'https://github.com/openMF/community-app/pulls?q=is%3Apr+author%3Akeshavagr025',
  },
  {
    role: 'Full Stack Development Intern',
    org: 'Unified Mentor Pvt Ltd · Remote',
    period: 'Apr 2025 – Jun 2025',
    detail: 'Shipped 3 MERN apps end-to-end, built 10+ reusable React components, and merged 5+ PRs.',
    url: 'https://github.com/keshavagr025',
  },
  {
    role: 'Hacktoberfest 2024 & GSSoC 2024',
    org: 'Open Source Programs (30+ Merged PRs)',
    period: 'Jun 2024 – Oct 2024',
    detail: '8+ merged PRs in Hacktoberfest (4 badges) and 20+ accepted PRs in GSSoC 2024.',
    url: 'https://github.com/pulls?q=is%3Apr+author%3Akeshavagr025+is%3Amerged',
  },
  {
    role: 'B.Tech in Computer Science',
    org: 'JUET, Guna',
    period: '2023 – 2027',
    detail: '4th year CSE · Runner-up Hacksagon 2025 (600+ teams) · Top 5 Compile Rush 2.0 · 650+ LeetCode.',
    url: 'https://leetcode.com/u/Keshav-codes',
  },
];

export default function EditorialPortfolio({ onSwitchTo3D }) {
  const [views, setViews] = useState(null);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('editorial_dark') === 'true');

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('editorial_dark', String(next));
      return next;
    });
  };

  useEffect(() => {
    let cancelled = false;
    fetch('https://api.counterapi.dev/v1/keshavagr025-portfolio/views/up')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Counter unavailable'))))
      .then((data) => {
        if (!cancelled && typeof data?.count === 'number') {
          setViews(data.count);
        }
      })
      .catch(() => {
        if (!cancelled) {
          const stored = Number(localStorage.getItem('portfolio_views') || '100') + 1;
          localStorage.setItem('portfolio_views', String(stored));
          setViews(stored);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-blue-500/20 ${
        darkMode ? 'editorial-dark bg-[#0a0a0b] text-[#f5f5f5]' : 'bg-[#ffffff] text-[#111111]'
      }`}
    >
      {/* Top Minimal Header */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md transition-colors duration-300 ${
          darkMode ? 'bg-[#0a0a0b]/85 border-b border-white/5' : 'bg-white/85'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/image/keshav.jpeg"
              alt="Keshav Agrawal"
              className={`w-9 h-9 rounded-full object-cover object-top border ${
                darkMode ? 'border-white/15' : 'border-black/10'
              }`}
            />
            <span className={`text-sm font-medium tracking-tight ${darkMode ? 'text-neutral-100' : 'text-neutral-800'}`}>
              Keshav Agrawal
            </span>
          </div>

          <nav
            className={`hidden md:flex items-center gap-7 text-xs font-medium tracking-[0.14em] uppercase ${
              darkMode ? 'text-neutral-400' : 'text-neutral-600'
            }`}
          >
            <a href="#work" className={`transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-black'}`}>Work</a>
            <a href="#experience" className={`transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-black'}`}>Experience</a>
            <a href="#about" className={`transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-black'}`}>About</a>
            <a href="#contact" className={`transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-black'}`}>Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className={`p-2 rounded-full border transition-colors ${
                darkMode
                  ? 'border-white/15 text-neutral-300 hover:text-white hover:border-white/30'
                  : 'border-neutral-200 text-neutral-600 hover:text-black hover:border-neutral-400'
              }`}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            {onSwitchTo3D && (
              <button
                onClick={onSwitchTo3D}
                className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                  darkMode
                    ? 'border-white/15 text-neutral-300 hover:text-white hover:border-white/30'
                    : 'border-neutral-200 text-neutral-600 hover:text-black hover:border-neutral-400'
                }`}
              >
                3D Mode
              </button>
            )}
            <a
              href="mailto:keshavagr204@gmail.com"
              className={`px-5 py-2 rounded-full text-xs font-medium transition-colors ${
                darkMode
                  ? 'bg-white text-[#0a0a0b] hover:bg-neutral-200'
                  : 'bg-[#111111] text-white hover:bg-neutral-800'
              }`}
            >
              Get in touch
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Hero Section */}
        <section className="pt-16 pb-20 md:pt-24 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <h1
              className="text-4xl sm:text-5xl md:text-[3.75rem] leading-[1.08] tracking-tight text-[#111111]"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Hello, I&apos;m Keshav building{' '}
              <span className="text-[#2563eb]">intelligent systems</span> that embody{' '}
              <span className="italic">craft</span> and feel{' '}
              <span className="italic">natural</span>.
            </h1>

            <p className="mt-6 text-base md:text-lg text-neutral-500 max-w-xl leading-relaxed">
              AI &amp; Full-Stack Engineer from JUET, Guna. Shipping production MERN &amp; LLM
              products, and contributing to open-source organizations like Kestra, C2SI ImageLab,
              and The Mifos Initiative.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-medium text-neutral-700 hover:border-neutral-900 hover:text-black transition-colors"
              >
                Digital contributions
              </a>
              <a
                href="https://github.com/pulls?q=is%3Apr+author%3Akeshavagr025+is%3Amerged"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-neutral-100 text-xs font-medium text-neutral-800 hover:bg-neutral-200 transition-colors"
              >
                <GitMerge size={13} className="text-emerald-600" />
                50+ Merged PRs
                <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Editorial Quick Facts */}
        <section className="pb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: '50+', label: 'Merged Open-Source PRs' },
              { value: '750+', label: 'LeetCode Problems Solved' },
              { value: '600+', label: 'Teams · Hacksagon Runner-up' },
              { value: '<50ms', label: 'Real-Time Socket.IO Latency' },
            ].map((fact) => (
              <Tilt
                key={fact.label}
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                glareEnable
                glareMaxOpacity={0.22}
                glareColor="#ffffff"
                glarePosition="all"
                scale={1.03}
                transitionSpeed={400}
                className={`p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow ${
                  darkMode
                    ? 'bg-[#141416] border-white/10'
                    : 'bg-[#f7f7f8] border-neutral-200/80'
                }`}
              >
                <div
                  className={`text-3xl md:text-4xl tracking-tight ${
                    darkMode ? 'text-[#f5f5f5]' : 'text-[#111111]'
                  }`}
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  {fact.value}
                </div>
                <div className="text-xs font-mono text-neutral-500 mt-1.5">
                  {fact.label}
                </div>
              </Tilt>
            ))}
          </div>
        </section>

        {/* Bento Showcase Grid */}
        <section id="work" className="pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={project.span}
              >
                <Tilt
                  tiltMaxAngleX={5}
                  tiltMaxAngleY={5}
                  glareEnable
                  glareMaxOpacity={0.15}
                  glareColor="#ffffff"
                  glarePosition="all"
                  scale={1.015}
                  transitionSpeed={450}
                  className={`h-full group rounded-3xl border overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 ${
                    darkMode
                      ? 'bg-[#141416] border-white/10 hover:border-white/20 hover:shadow-black/40'
                      : 'bg-[#f7f7f8] border-neutral-200/80 hover:border-neutral-300 hover:shadow-black/5'
                  }`}
                >
                <div className="overflow-hidden bg-neutral-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-60 md:h-72 object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-6 md:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className={`text-xl md:text-2xl tracking-tight ${darkMode ? 'text-[#f5f5f5]' : 'text-[#111111]'}`}
                        style={{ fontFamily: "'Satisfy', cursive" }}
                      >
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="p-2 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:text-black hover:border-neutral-400 transition-colors"
                        >
                          <Github size={14} />
                        </a>
                        {project.live !== '#' && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            className="p-2 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:text-black hover:border-neutral-400 transition-colors"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-xs font-mono text-neutral-500 mt-1">{project.subtitle}</p>
                    <p
                      className={`text-base md:text-lg mt-3 leading-relaxed ${
                        darkMode ? 'text-neutral-200' : 'text-neutral-800'
                      }`}
                      style={{ fontFamily: "'Caveat', cursive" }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-mono text-neutral-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                </Tilt>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Recent Adventures (Experience & Open Source PRs) */}
        <section id="experience" className="py-20 border-t border-neutral-200 scroll-mt-20">
          <div className="mb-12 flex items-end justify-between">
            <h2
              className="text-3xl md:text-4xl text-[#111111] tracking-tight"
              style={{ fontFamily: "'Satisfy', cursive" }}
            >
              Recent <span className="italic">adventures</span>
            </h2>
            <span className="text-xs font-mono text-neutral-500">
              Experience &amp; Open Source
            </span>
          </div>

          <div className="divide-y divide-neutral-200">
            {ADVENTURES.map((item) => (
              <a
                key={item.org + item.role}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center group hover:bg-neutral-50/80 -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="md:col-span-3 text-sm font-medium text-[#111111] group-hover:text-[#2563eb] transition-colors">
                  {item.role}
                </div>
                <div className="md:col-span-4 text-sm text-neutral-700 font-medium">
                  {item.org}
                </div>
                <div className="md:col-span-3 text-xs text-neutral-500 leading-relaxed">
                  {item.detail}
                </div>
                <div className="md:col-span-2 text-xs font-mono text-neutral-500 md:text-right flex items-center md:justify-end gap-1.5">
                  <span>{item.period}</span>
                  <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Editorial About / Story */}
        <section id="about" className="py-20 border-t border-neutral-200 scroll-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4">
              <h2
                className="text-2xl md:text-3xl text-[#111111] leading-snug"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Building with <span className="italic">purpose</span> &amp; strong fundamentals
              </h2>
            </div>

            <div className="md:col-span-4 text-sm text-neutral-600 leading-relaxed space-y-4">
              <p>
                I&apos;m a 4th-year B.Tech Computer Science student at JUET, Guna, working at the
                intersection of AI engineering and full-stack web systems.
              </p>
              <p>
                From integrating Groq, OpenAI, and Claude into production MERN applications to
                solving 750+ DSA problems on LeetCode, I care deeply about both system reliability
                and user experience.
              </p>
            </div>

            <div className="md:col-span-4 text-sm text-neutral-600 leading-relaxed space-y-4">
              <p>
                Outside of personal products, I actively contribute to open-source communities—refactoring
                architectures, improving CI/CD pipelines, and fixing core bugs across Kestra, C2SI
                ImageLab, and The Mifos Initiative.
              </p>
              <div className="space-y-2.5 pt-2 text-xs">
                {[
                  { cat: 'Programming', items: 'C, C++, Python, Java, JavaScript, TypeScript' },
                  { cat: 'Backend', items: 'Node.js, Express.js, FastAPI, REST APIs, Flask' },
                  { cat: 'Databases', items: 'MySQL, MongoDB, Supabase' },
                  { cat: 'Frontend', items: 'HTML5, CSS3, JavaScript, React.js, Tailwind CSS' },
                  { cat: 'AI/ML', items: 'Machine Learning, Deep Learning, Generative AI, LLMs, NLP, Computer Vision, RAG' },
                  { cat: 'Cloud', items: 'AWS, Vercel, Render, Netlify, Streamlit' },
                  { cat: 'Tools', items: 'Git, GitHub, Docker, Postman, Jira, Jupyter Notebook' },
                ].map((row) => (
                  <div key={row.cat} className="flex flex-col sm:flex-row sm:gap-2">
                    <span className="font-mono font-semibold text-[#111111] shrink-0">{row.cat}:</span>
                    <span className="text-neutral-600">{row.items}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Footer */}
        <footer id="contact" className="pt-16 pb-14 border-t border-neutral-200 scroll-mt-20">
          <h2
            className={`text-4xl sm:text-6xl md:text-[5rem] leading-[1.02] tracking-tight ${
              darkMode ? 'text-[#f5f5f5]' : 'text-[#111111]'
            }`}
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Build the world with <span className="italic">intention</span>
          </h2>

          <div className="mt-12 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://github.com/keshavagr025"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/keshav-agrawal025/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://leetcode.com/u/Keshav-codes"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black transition-colors"
              >
                LeetCode
              </a>
              <a
                href="/resume.pdf"
                download
                className="hover:text-black transition-colors"
              >
                Read CV
              </a>
            </div>
            <div className="flex items-center gap-4">
              {views !== null && (
                <span className="inline-flex items-center gap-1.5 font-mono text-neutral-500">
                  <Eye size={13} />
                  {views.toLocaleString()} views
                </span>
              )}
              <span>keshavagr204@gmail.com</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
