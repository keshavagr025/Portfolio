import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-white tracking-tight">
          Let&apos;s Build Something <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">
            Impactful.
          </span>
        </h2>
        
        <p className="text-base md:text-lg text-slate-300 mb-10 max-w-xl mx-auto leading-relaxed">
          Open to full-stack &amp; AI engineering opportunities. Whether you have a role, project, or collaboration in mind, let&apos;s connect.
        </p>

        <a 
          href="mailto:keshavagr204@gmail.com" 
          className="inline-block px-10 py-3.5 bg-white hover:bg-slate-200 text-slate-950 font-semibold text-base rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-white/10"
        >
          Get In Touch
        </a>

        <div className="mt-20 flex gap-8 justify-center items-center text-gray-500 font-mono text-sm">
          <a href="https://github.com/keshavagr025" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a>
          <a href="https://leetcode.com/u/Keshav-codes" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">LeetCode</a>
          <a href="https://codechef.com/users/keshav76" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">CodeChef</a>
        </div>
      </motion.div>
    </div>
  );
}
