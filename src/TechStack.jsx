import React from 'react';
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiRedis,
  SiLangchain,
  SiHuggingface,
  SiScikitlearn,
  SiTensorflow,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiPytest,
} from 'react-icons/si';
import {
  Boxes,
  Eye,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  CUSTOM ICONS FOR TECH WITHOUT STANDARD SIMPLE ICONS               */
/* ------------------------------------------------------------------ */

export function SqlServerIcon({ className = 'w-3.5 h-3.5 shrink-0' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.2 5.3c0-1.8-4.1-3.3-9.2-3.3S2.8 3.5 2.8 5.3v13.4c0 1.8 4.1 3.3 9.2 3.3s9.2-1.5 9.2-3.3V5.3zm-9.2-1.6c4.1 0 7.4 1 7.4 1.6s-3.3 1.6-7.4 1.6-7.4-1-7.4-1.6 3.3-1.6 7.4-1.6zm0 5.4c4.1 0 7.4 1 7.4 1.6s-3.3 1.6-7.4 1.6-7.4-1-7.4-1.6 3.3-1.6 7.4-1.6zm0 5.4c4.1 0 7.4 1 7.4 1.6s-3.3 1.6-7.4 1.6-7.4-1-7.4-1.6 3.3-1.6 7.4-1.6zm0 5.4c-4.1 0-7.4-1-7.4-1.6v-.3c1.7 1 4.4 1.6 7.4 1.6s5.7-.6 7.4-1.6v.3c0 .6-3.3 1.6-7.4 1.6z" />
    </svg>
  );
}

export function ChromaIcon({ className = 'w-3.5 h-3.5 shrink-0' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="6.5" cy="6.5" r="4.2" />
      <circle cx="17.5" cy="6.5" r="4.2" opacity="0.85" />
      <circle cx="6.5" cy="17.5" r="4.2" opacity="0.7" />
      <circle cx="17.5" cy="17.5" r="4.2" opacity="0.5" />
    </svg>
  );
}

export function OpenAIIcon({ className = 'w-3.5 h-3.5 shrink-0' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zM8.307 13.935L5.78 12.476l2.527-1.458 2.527 1.458-2.527 1.459z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  DATA: 6 CATEGORIES & 24 USER TECHNOLOGIES                         */
/* ------------------------------------------------------------------ */

export const TECH_CATEGORIES = [
  {
    category: 'LANGUAGES',
    skills: [
      { name: 'Python', icon: SiPython, darkColor: '#60a5fa', lightColor: '#2563eb' },
      { name: 'TypeScript', icon: SiTypescript, darkColor: '#3b82f6', lightColor: '#1d4ed8' },
      { name: 'JavaScript', icon: SiJavascript, darkColor: '#facc15', lightColor: '#ca8a04' },
    ],
  },
  {
    category: 'FRAMEWORKS',
    skills: [
      { name: 'FastAPI', icon: SiFastapi, darkColor: '#2dd4bf', lightColor: '#0d9488' },
      { name: 'React', icon: SiReact, darkColor: '#38bdf8', lightColor: '#0284c7' },
      { name: 'Node.js', icon: SiNodedotjs, darkColor: '#4ade80', lightColor: '#16a34a' },
      { name: 'Express.js', icon: SiExpress, darkColor: '#e2e8f0', lightColor: '#334155' },
      { name: 'Vite', icon: SiVite, darkColor: '#c084fc', lightColor: '#9333ea' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, darkColor: '#38bdf8', lightColor: '#0284c7' },
    ],
  },
  {
    category: 'DATABASES',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, darkColor: '#7dd3fc', lightColor: '#2563eb' },
      { name: 'Microsoft SQL Server', icon: SqlServerIcon, darkColor: '#f87171', lightColor: '#dc2626' },
      { name: 'Redis', icon: SiRedis, darkColor: '#f87171', lightColor: '#dc2626' },
      { name: 'ChromaDB', icon: ChromaIcon, darkColor: '#fb7185', lightColor: '#e11d48' },
    ],
  },
  {
    category: 'CLOUD AND DEVOPS',
    skills: [
      { name: 'Docker', icon: SiDocker, darkColor: '#38bdf8', lightColor: '#0284c7' },
      { name: 'Git', icon: SiGit, darkColor: '#fb923c', lightColor: '#ea580c' },
      { name: 'GitHub Actions', icon: SiGithubactions, darkColor: '#7dd3fc', lightColor: '#2563eb' },
    ],
  },
  {
    category: 'AI / ML',
    skills: [
      { name: 'LLM APIs', icon: OpenAIIcon, darkColor: '#34d399', lightColor: '#059669' },
      { name: 'LangChain', icon: SiLangchain, darkColor: '#2dd4bf', lightColor: '#0f766e' },
      { name: 'Sentence Transformers', icon: SiHuggingface, darkColor: '#fbbf24', lightColor: '#d97706' },
      { name: 'Vector Embeddings', icon: Boxes, darkColor: '#c084fc', lightColor: '#9333ea' },
      { name: 'Vision LLMs', icon: Eye, darkColor: '#f472b6', lightColor: '#db2777' },
      { name: 'Scikit-learn', icon: SiScikitlearn, darkColor: '#fb923c', lightColor: '#ea580c' },
      { name: 'TensorFlow', icon: SiTensorflow, darkColor: '#fb923c', lightColor: '#ea580c' },
    ],
  },
  {
    category: 'TESTING',
    skills: [
      { name: 'Pytest', icon: SiPytest, darkColor: '#38bdf8', lightColor: '#0284c7' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  REUSABLE TECH BADGE COMPONENT                                     */
/* ------------------------------------------------------------------ */

export function TechBadge({ name, icon: Icon, darkColor, lightColor, color, theme }) {
  const isPaper = theme === 'paper';
  const resolvedColor = isPaper ? (lightColor || color) : (darkColor || color);

  const badgeClasses = isPaper
    ? 'bg-white border-zinc-200/90 text-zinc-700 hover:border-sky-600/40 hover:bg-sky-50/40 hover:text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
    : 'bg-[#1b2333] border-white/[0.09] text-slate-200 hover:border-sky-400/45 hover:bg-[#2a364e] hover:text-white';

  return (
    <div
      className={`group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[12px] sm:text-[12.5px] font-mono select-none transition-all duration-200 cursor-default hover:-translate-y-[1px] ${badgeClasses}`}
    >
      {Icon && (
        <span
          className="w-3.5 h-3.5 shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
          style={resolvedColor ? { color: resolvedColor } : undefined}
        >
          <Icon size={14} className="w-3.5 h-3.5 shrink-0" />
        </span>
      )}
      <span className="leading-none whitespace-nowrap tracking-[-0.01em]">{name}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN TECH STACK / WHAT I BUILD WITH SECTION                       */
/* ------------------------------------------------------------------ */

export default function TechStackSection({ themeClasses, theme }) {
  const isPaper = theme === 'paper';

  return (
    <section id="tech-stack" className="py-12 sm:py-16 px-5 sm:px-8 text-left">
      {/* Main Section Header */}
      <div className="mb-7 sm:mb-9">
        <h2 className={`font-heading text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] ${themeClasses.headline}`}>
          What I Build With
        </h2>
      </div>

      {/* Architectural Specification Grid */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isPaper
            ? 'bg-white/80 border-zinc-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)]'
            : 'bg-[#252f42]/90 border-white/[0.09]'
        }`}
      >
        {TECH_CATEGORIES.map((cat, idx) => (
          <div
            key={cat.category}
            className={`px-4 sm:px-6 py-4 sm:py-4.5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 transition-colors duration-200 ${
              idx !== TECH_CATEGORIES.length - 1 ? `border-b ${themeClasses.borderMuted}` : ''
            } ${isPaper ? 'hover:bg-zinc-50/70' : 'hover:bg-white/[0.015]'}`}
          >
            {/* Category Label on Left */}
            <div className="sm:w-44 md:w-48 shrink-0">
              <span
                className={`text-[11px] sm:text-[11.5px] font-semibold tracking-[0.12em] uppercase font-mono ${themeClasses.meta}`}
              >
                {cat.category}
              </span>
            </div>

            {/* Badges on Right */}
            <div className="flex-1 flex flex-wrap gap-2">
              {cat.skills.map((tech) => (
                <TechBadge
                  key={tech.name}
                  name={tech.name}
                  icon={tech.icon}
                  darkColor={tech.darkColor}
                  lightColor={tech.lightColor}
                  theme={theme}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
