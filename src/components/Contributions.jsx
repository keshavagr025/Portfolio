import React from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, ExternalLink, Github, GitMerge, Terminal, Sparkles } from 'lucide-react';

const contributions = [
  {
    org: 'Kestra (kestra-io)',
    repo: 'kestra-io/kestra',
    repoUrl: 'https://github.com/kestra-io/kestra',
    period: '2026',
    role: 'Open Source Contributor',
    summary:
      'Identified and reported core expression evaluation bugs in Kestra’s TruthUtils and Assert task execution.',
    accent: 'text-purple-400',
    borderAccent: 'border-purple-500/30',
    badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    prs: [
      {
        number: 'Issue #20311',
        title: 'TruthUtils.isFalsy(null) returns false, so Assert passes on a null condition',
        url: 'https://github.com/kestra-io/kestra/issues/20311',
        status: 'Issue',
      },
      {
        number: 'PRs',
        title: 'View authored pull requests in kestra-io/kestra',
        url: 'https://github.com/kestra-io/kestra/pulls?q=is%3Apr+author%3Akeshavagr025',
        status: 'PR',
      },
    ],
  },
  {
    org: 'C2SI — ImageLab',
    repo: 'c2siorg/ImageLab',
    repoUrl: 'https://github.com/c2siorg/ImageLab',
    period: 'Open Source',
    role: 'Contributor',
    summary:
      'Contributed to C2SI’s interactive image processing platform built with Java/JavaFX, OpenCV, and Blockly.',
    accent: 'text-sky-400',
    borderAccent: 'border-sky-500/30',
    badgeBg: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
    prs: [
      {
        number: 'PRs',
        title: 'View authored pull requests in c2siorg/ImageLab',
        url: 'https://github.com/c2siorg/ImageLab/pulls?q=is%3Apr+author%3Akeshavagr025',
        status: 'PR',
      },
    ],
  },
  {
    org: 'The Mifos Initiative (openMF)',
    repo: 'openMF/mcp-mifosx-self-service',
    repoUrl: 'https://github.com/openMF/mcp-mifosx-self-service',
    period: 'Nov 2025 – Present',
    role: 'Open Source Contributor',
    summary:
      'Refactored MCP microservice architecture into modular layers, optimized CI/CD pipelines across Python environments, and patched API/auth defects.',
    accent: 'text-emerald-400',
    borderAccent: 'border-emerald-500/30',
    badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    prs: [
      {
        number: '#24',
        title: 'Refactor project structure into modular routers, schemas, utils & config',
        url: 'https://github.com/openMF/mcp-mifosx-self-service/pull/24',
        status: 'PR',
      },
      {
        number: '#19',
        title: 'Improve CI workflow for faster validation across Python environments',
        url: 'https://github.com/openMF/mcp-mifosx-self-service/pull/19',
        status: 'PR',
      },
      {
        number: '#7',
        title: 'Modularize project structure (feature/refactor-project-structure)',
        url: 'https://github.com/openMF/mcp-mifosx-self-service/pull/7',
        status: 'PR',
      },
      {
        number: 'community-app',
        title: 'View authored pull requests in openMF/community-app',
        url: 'https://github.com/openMF/community-app/pulls?q=is%3Apr+author%3Akeshavagr025',
        status: 'PR',
      },
    ],
  },
  {
    org: 'Hacktoberfest 2024',
    repo: 'Open Source Repositories',
    repoUrl: 'https://github.com/keshavagr025',
    period: 'Oct 2024',
    role: '8+ Merged PRs · 4 Completion Badges',
    summary:
      'Contributed feature enhancements, bug fixes, and documentation improvements across multiple community-maintained open-source repositories.',
    accent: 'text-orange-400',
    borderAccent: 'border-orange-500/30',
    badgeBg: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
    prs: [
      {
        number: '8+ PRs',
        title: 'View all merged pull requests on GitHub',
        url: 'https://github.com/pulls?q=is%3Apr+author%3Akeshavagr025+is%3Amerged',
        status: 'Merged',
      },
    ],
  },
  {
    org: 'GirlScript Summer of Code (GSSoC 2024)',
    repo: 'Open Source Repositories',
    repoUrl: 'https://github.com/keshavagr025',
    period: 'Jun 2024',
    role: '20+ Accepted PRs',
    summary:
      'Delivered 20+ accepted pull requests spanning full-stack feature additions, UI/UX fixes, and technical documentation upgrades.',
    accent: 'text-cyan-400',
    borderAccent: 'border-cyan-500/30',
    badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    prs: [
      {
        number: '20+ PRs',
        title: 'Explore all authored pull requests on GitHub',
        url: 'https://github.com/pulls?q=is%3Apr+author%3Akeshavagr025',
        status: 'Accepted',
      },
    ],
  },
];

export default function Contributions() {
  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono mb-4">
            <GitPullRequest size={14} /> Real-World Impact
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">
            Open Source & PRs
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mt-3">
            Real-world contributions, architectural refactors, CI/CD optimizations, and merged pull requests across open-source organizations.
          </p>

          {/* Merged PRs Summary Strip */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3Akeshavagr025+is%3Amerged"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs md:text-sm font-semibold hover:bg-emerald-500/20 transition-all"
            >
              <GitMerge size={15} />
              30+ Merged PRs
              <ExternalLink size={12} />
            </a>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-mono text-xs md:text-sm">
              <Github size={15} className="text-cyan-400" />
              5+ Open-Source Orgs &amp; Programs
            </span>
          </div>
        </div>

        {/* Contribution Cards */}
        <div className="space-y-8">
          {contributions.map((item, idx) => (
            <motion.div
              key={item.org}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 hover:${item.borderAccent} backdrop-blur-md transition-all duration-300`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl font-bold text-white">{item.org}</h3>
                    <span className={`text-xs font-mono px-3 py-1 rounded-full border ${item.badgeBg}`}>
                      {item.role}
                    </span>
                  </div>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs font-mono mt-1.5 ${item.accent} hover:underline`}
                  >
                    <Github size={13} />
                    {item.repo}
                    <ExternalLink size={11} />
                  </a>
                </div>
                <span className="text-xs font-mono text-gray-400 bg-black/40 border border-white/10 px-3 py-1.5 rounded-full self-start md:self-auto">
                  {item.period}
                </span>
              </div>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                {item.summary}
              </p>

              {/* PR List */}
              <div className="space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-gray-500 flex items-center gap-2 mb-2">
                  <Terminal size={12} /> Pull Requests
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {item.prs.map((pr) => (
                    <a
                      key={pr.url + pr.number}
                      href={pr.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-500/40 hover:bg-white/5 transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold border shrink-0 ${item.badgeBg}`}>
                          <GitMerge size={12} />
                          {pr.number}
                        </span>
                        <span className="text-sm text-gray-200 group-hover:text-cyan-300 transition-colors truncate">
                          {pr.title}
                        </span>
                      </div>
                      <ExternalLink size={15} className="text-gray-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://github.com/pulls?q=is%3Apr+author%3Akeshavagr025"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/15 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-sm font-mono text-gray-200 hover:text-cyan-300 transition-all"
          >
            <Sparkles size={15} className="text-cyan-400" />
            View All Pull Requests on GitHub
            <ExternalLink size={14} />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
