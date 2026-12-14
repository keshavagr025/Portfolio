import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowDown, Trophy, Star, Github } from 'lucide-react';

const ROLES = [
  'AI + Full-Stack Engineer',
  'MERN Stack Developer',
  'LLM Integration Specialist',
  'Open Source Contributor',
];

const BADGES = [
  { icon: Trophy, label: 'Hacksagon Runner-up', color: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10' },
  { icon: Github, label: 'GSSoC Contributor',   color: 'text-green-400 border-green-400/30 bg-green-400/10' },
  { icon: Github, label: 'GSSoC Contributor',   color: 'text-green-400 border-green-400/30 bg-green-400/10' },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="flex flex-col items-center justify-center text-center w-full max-w-2xl mx-auto gap-5 px-6"
    >
      {/* Professional Status Pill */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 font-mono text-xs tracking-wide"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Open to Full-Stack &amp; AI Engineering Roles
      </motion.div>

      {/* NAME — crisp executive typography */}
      <div className="leading-[0.95] -space-y-1">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-6xl md:text-[5.5rem] font-extrabold text-white tracking-tight"
        >
          Keshav{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">
            Agrawal
          </span>
        </motion.h1>
      </div>

      {/* Typing role */}
      <p className="text-xs md:text-sm font-mono uppercase tracking-[0.22em] text-slate-400 min-h-[1.2rem]">
        {displayed}<span className="animate-pulse text-cyan-400">|</span>
      </p>

      {/* Tagline */}
      <p className="text-sm md:text-base text-slate-300 max-w-lg leading-relaxed">
        Building production-grade AI applications and scalable MERN systems—bridging LLM intelligence with clean full-stack engineering.
      </p>

      {/* Horizontal Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full mt-2">
        <a
          href="#contact"
          onClick={(e) => handleScroll(e, 'contact')}
          className="px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold text-sm hover:bg-slate-200 active:scale-95 transition-all shadow-lg shadow-white/10"
        >
          Get In Touch
        </a>
        <a
          href="#projects"
          onClick={(e) => handleScroll(e, 'projects')}
          className="px-6 py-3 rounded-xl border border-white/15 bg-white/5 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/30 active:scale-95 transition-all"
        >
          View Work
        </a>
        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <Download size={15} />
          Resume
        </a>
      </div>

      {/* Bouncing arrow */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        className="mt-1 text-gray-600"
      >
        <ArrowDown size={18} />
      </motion.div>
    </motion.div>
  );
}
