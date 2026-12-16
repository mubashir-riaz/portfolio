import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Search,
  Sun,
  Moon,
  Calendar,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Mail,
  Menu,
  Rss,
  Workflow,
  Boxes,
  FileText,
  Check,
  Copy,
  Terminal,
  GraduationCap,
  Code2,
} from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';
import TechStackSection from './src/TechStack.jsx';

/* ------------------------------------------------------------------ */
/*  PROFILE DATA                                                      */
/* ------------------------------------------------------------------ */
const PROFILE = {
  name: 'Mubashir Riaz',
  handle: '@mubashir',
  role: 'AI Backend Engineer & Intelligent Systems Developer',
  email: 'mubashiriaz10@gmail.com',
  avatar: '/profile.jpeg',
  github: 'https://github.com/mubashir-riaz', // <-- PUT YOUR GITHUB REFERENCE / PROFILE LINK HERE
  githubUsername: 'mubashir-riaz', // <-- PUT YOUR GITHUB USERNAME FOR CONTRIBUTIONS HERE
  linkedin: 'https://www.linkedin.com/in/mubashir-riaz-51a881424/',
  descriptionLines: [
    'AI Backend Engineer',
    'Every commit lands on GitHub for you to fork & remix.',
  ],
};

/* ------------------------------------------------------------------ */
/*  02 FEATURED PROJECTS DATA                                         */
/* ------------------------------------------------------------------ */
const FEATURED_PROJECTS = [
  {
    id: 'invoice-guard',
    number: '01',
    title: 'InvoiceGuard AI',
    subtitle: 'Autonomous Multi-Modal Freight Auditing & Tariff Engine',
    description:
      'Built an autonomous multimodal freight auditing and tariff engine using Vision LLMs to extract dense tabular invoice items and automate carrier disputes at scale.',
    category: 'AI Auditing Platform',
    status: 'Production Ready',
    mainTech: ['FastAPI', 'Vision LLMs', 'PostgreSQL', 'Redis'],
    problem:
      'Freight billing has an error rate of 12–18% due to complex tariff schedules, ambiguous line-item surcharges (fuel adjustments, detention, accessorial tariffs), and scanned unstandardized paper receipts that break traditional OCR bounding-box templates. Manual audits average 25 minutes per invoice.',
    solution:
      'Architected an end-to-end multimodal auditing pipeline using Vision LLMs to extract dense tabular invoice line items with 98.4% accuracy without fragile OCR templates. Reconciles charges deterministically against contracted tariff schedules in PostgreSQL and auto-generates carrier dispute packages.',
    pipelineSteps: [
      { step: '01', label: 'Ingest', desc: 'Scanned PDF / image invoice intake' },
      { step: '02', label: 'Vision LLM', desc: 'Tabular extraction without bounding boxes' },
      { step: '03', label: 'Tariff DB', desc: 'Deterministic PostgreSQL rate card check' },
      { step: '04', label: 'Delta Audit', desc: 'Mathematical discrepancy & overcharge delta' },
      { step: '05', label: 'Dispute Out', desc: 'Automated carrier dispute claim & proof' },
    ],
    architectureDiagram: `┌────────────────────────┐      ┌─────────────────────────┐      ┌────────────────────────┐
│ Scanned PDFs / Invoices│ ───► │ Vision LLM Extractor    │ ───► │ Structured JSON Tables │
└────────────────────────┘      │ (Tabular Line Items)    │      └───────────┬────────────┘
                                └─────────────────────────┘                  │
                                                                             ▼
┌────────────────────────┐      ┌─────────────────────────┐      ┌────────────────────────┐
│ Carrier Dispute Emails │ ◄─── │ Delta & Overcharge Calc │ ◄─── │ PostgreSQL Tariff DB   │
│ & Proof PDF Packages   │      │ (Mathematical Proof)    │      │ (Contracted Schedules) │
└────────────────────────┘      └─────────────────────────┘      └────────────────────────┘`,
    techStack: [
      'Python',
      'FastAPI',
      'Vision LLMs',
      'PostgreSQL',
      'Redis',
      'Docker',
      'LangChain',
    ],
    metrics: [
      '98.4% Tabular Accuracy',
      'Audit Speed: 25m → <4s',
      'Zero OCR Template Brittleness',
    ],
    liveDemo: 'https://invoiceguard-ai.vercel.app', // <-- Replace with your live deployment URL if hosted
    github: 'https://github.com/mubashir-riaz/InvoiceGuard-ai',
    articleId: 'invoice-guard',
  },
  {
    id: 'docu-mind',
    number: '02',
    title: 'DocuMind AI',
    subtitle: 'Zero-Hallucination Enterprise RAG Assistant with Page-Level Citations',
    description:
      'Built an enterprise citation-grounded RAG assistant with layout-aware parsing and sub-second vector search, delivering reliable document intelligence at scale.',
    category: 'Vector RAG Search',
    status: 'Production Ready',
    mainTech: ['FastAPI', 'ChromaDB', 'Llama 3.3', 'LangChain'],
    problem:
      'Standard RAG pipelines break down when querying dense, multi-page business documents (financial spreadsheets with merged cells, scanned reports, multi-column decks). They lose tabular structure, causing cross-context hallucinations and lack verifiable audit provenance.',
    solution:
      'Engineered a high-precision RAG system featuring multi-stage layout-aware parsing, hierarchical table-preserving chunking, and sub-second vector retrieval using ChromaDB. Paired with Llama 3.3 for citation-grounded response generation that anchors assertions to exact source pages and cells.',
    pipelineSteps: [
      { step: '01', label: 'Doc Parser', desc: 'DOM-tree layout intake (PDF, XLSX, DOCX)' },
      { step: '02', label: 'Chunking', desc: 'Hierarchical schema-preserving chunking' },
      { step: '03', label: 'ChromaDB', desc: 'Dense vector embeddings & metadata filters' },
      { step: '04', label: 'Re-ranking', desc: 'Cross-encoder query context alignment' },
      { step: '05', label: 'Synthesis', desc: 'Grounded Llama 3.3 with citation pills' },
    ],
    architectureDiagram: `┌────────────────────────┐      ┌─────────────────────────┐      ┌────────────────────────┐
│ Multi-Format Documents │ ───► │ Hierarchical DOM Parser │ ───► │ Layout-Aware Chunking  │
│ (PDF, XLSX, DOCX)      │      │ (Preserves Tables)      │      └───────────┬────────────┘
└────────────────────────┘      └─────────────────────────┘                  │
                                                                             ▼
┌────────────────────────┐      ┌─────────────────────────┐      ┌────────────────────────┐
│ Interactive Citations  │ ◄─── │ Grounded Synthesis      │ ◄─── │ ChromaDB & Reranker    │
│ (Source Page & Cell)   │      │ (Llama 3.3 Engine)      │      │ (Dense Semantic Search)│
└────────────────────────┘      └─────────────────────────┘      └────────────────────────┘`,
    techStack: [
      'FastAPI',
      'React',
      'Python',
      'ChromaDB',
      'Llama 3.3',
      'LangChain',
      'Tailwind CSS',
    ],
    metrics: [
      'Zero-Hallucination Guarantee',
      'Sub-Second Vector Search',
      'Page-Level Source Citations',
    ],
    liveDemo: 'https://documind-ai.vercel.app', // <-- Replace with your live deployment URL if hosted
    github: 'https://github.com/mubashir-riaz/documind-ai',
    articleId: 'docu-mind',
  },
];

/* ------------------------------------------------------------------ */
/*  POSTS / WRITING / ARTICLES DATA                                   */
/* ------------------------------------------------------------------ */
const POSTS = [
  {
    id: 'invoice-guard',
    title: 'Building InvoiceGuard: Multi-Modal Freight Auditing with Vision LLMs',
    date: '24 Feb, 2026',
    category: 'AI Auditing Platform',
    description:
      'How we automated freight rate verification, contract invoice parsing, and dispute generation using FastAPI and multimodal Vision LLMs.',
    github: 'https://github.com/mubashir-riaz/InvoiceGuard-ai',
    tags: ['Vision LLMs', 'FastAPI', 'PostgreSQL', 'Docker', 'Automation'],
    codeSnippet: `def process_invoice(invoice_file):
    # Extract structured charge tables via multimodal Vision LLM
    extracted_data = vision_llm.extract_invoice(invoice_file)

    # Reconcile against contracted tariff schedules
    audit_result = rate_auditor.validate(
        charges=extracted_data.line_items,
        contract=carrier_contract
    )

    if audit_result.has_discrepancies:
        dispute_email = generator.create_dispute(audit_result)
        return {"status": "DISPUTED", "savings": audit_result.delta, "email": dispute_email}

    return {"status": "APPROVED", "total": audit_result.total_approved}`,
    fullContent: [
      'Freight billing has historically been plagued by billing discrepancies: ambiguous line-item surcharges, variable fuel adjustments, and unstandardized scanned PDF receipts that break traditional OCR engines.',
      'To solve this, InvoiceGuard AI introduces a multimodal pipeline. We use Vision LLMs to extract dense tabular line items directly from complex PDFs without brittle bounding-box rules.',
      'The extracted data is cross-referenced against contracted tariff rate tables stored in PostgreSQL. When overcharges or unauthorized accessorial fees are detected, the system generates dispute-ready summaries with exact mathematical proofs and pre-drafted carrier dispute emails.',
      'In production benchmarks, this automated auditing pipeline reduced invoice processing turnaround from 25 minutes per invoice to under 4 seconds with 98.4% extraction accuracy.',
    ],
    highlights: [
      'Multimodal invoice parsing with zero reliance on brittle OCR templates',
      'Deterministic rule-engine cross-referencing contracted vs billed rates',
      'Automated overcharge detection with currency delta calculations',
      'FastAPI async architecture with Redis caching for instant validation',
    ],
    stack: ['Python', 'FastAPI', 'Vision LLMs', 'PostgreSQL', 'Redis', 'Docker', 'LangChain'],
  },
  {
    id: 'docu-mind',
    title: 'DocuMind: Zero-Hallucination Document Assistant with ChromaDB & RAG',
    date: '18 Jan, 2026',
    category: 'Vector RAG Search',
    description:
      'Deep dive into multi-format document chunking, semantic vector embeddings with ChromaDB, and citation-grounded generation using Llama 3.3.',
    github: 'https://github.com/mubashir-riaz/documind-ai',
    tags: ['RAG', 'ChromaDB', 'Llama 3.3', 'FastAPI', 'Vector Search'],
    codeSnippet: `def ask_document(question: str, document_id: str) -> GroundedAnswer:
    # 1. Semantic vector search scoped to active document
    relevant_chunks = vector_store.search(
        query=question,
        document_id=document_id,
        top_k=4
    )

    # 2. Strict citation context assembly
    context = format_citation_context(relevant_chunks)

    # 3. Grounded generation with source traceability
    return llm.generate_with_citations(
        prompt=question,
        context=context,
        temperature=0.1
    )`,
    fullContent: [
      'Traditional Retrieval-Augmented Generation (RAG) often breaks down when documents mix disparate formats: financial spreadsheets with merged cells, scanned PDF reports, and PowerPoint slides.',
      'DocuMind AI addresses this through a multi-stage ingestion pipeline: documents are parsed into structured DOM trees, hierarchically chunked to preserve tabular integrity, and indexed with dense embeddings into ChromaDB.',
      'When users ask natural-language questions, the retrieval pipeline performs dense semantic search filtered by document scope, followed by a citation-grounded synthesis pass using Llama 3.3.',
      'Every answer provides interactive citation pills that link directly to the source page and section, eliminating hallucinations and building trust for high-stakes business document review.',
    ],
    highlights: [
      'Multi-format parser for PDF, DOCX, XLSX, PPTX, and TXT files',
      'Hierarchical semantic chunking preserving table structure and metadata',
      'Sub-second vector retrieval with ChromaDB embedded indexing',
      'Source-aware grounded response synthesis with page-level citations',
    ],
    stack: ['FastAPI', 'React', 'Python', 'ChromaDB', 'Llama 3.3', 'LangChain'],
  },
];

/* ------------------------------------------------------------------ */
/*  MONOCHROME SVG BRAND ICONS                                        */
/* ------------------------------------------------------------------ */
export function GithubIcon({
  className = 'w-[18px] h-[18px]',
  size,
  strokeWidth = 1.9,
  ...props
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export function LinkedinIcon({
  className = 'w-[18px] h-[18px]',
  size,
  strokeWidth = 1.9,
  ...props
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 1 0 -4 0" />
      <rect x="3" y="3" width="18" height="18" rx="4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  ANIMATED TYPEWRITER TEXT LINE                                     */
/* ------------------------------------------------------------------ */
function TypewriterLine({ themeClasses }) {
  const PREFIX = 'I design systems that ';
  const WORDS = ['solve', 'scale', 'perform'];

  const [prefixIndex, setPrefixIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState('TYPING_PREFIX');

  useEffect(() => {
    let timeout;

    if (phase === 'TYPING_PREFIX') {
      if (prefixIndex < PREFIX.length) {
        timeout = setTimeout(() => {
          setPrefixIndex((prev) => prev + 1);
        }, 48);
      } else {
        setPhase('TYPING_WORD');
      }
    } else if (phase === 'TYPING_WORD') {
      const currentWord = WORDS[wordIndex];
      if (charIndex < currentWord.length) {
        timeout = setTimeout(() => {
          setCharIndex((prev) => prev + 1);
        }, 62);
      } else {
        setPhase('PAUSE_WORD');
      }
    } else if (phase === 'PAUSE_WORD') {
      timeout = setTimeout(
        () => {
          if (wordIndex < WORDS.length - 1) {
            setPhase('DELETING_WORD');
          } else {
            setPhase('DELETING_ALL');
          }
        },
        wordIndex === WORDS.length - 1 ? 1800 : 1300
      );
    } else if (phase === 'DELETING_WORD') {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setCharIndex((prev) => prev - 1);
        }, 38);
      } else {
        setWordIndex((prev) => prev + 1);
        setPhase('TYPING_WORD');
      }
    } else if (phase === 'DELETING_ALL') {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setCharIndex((prev) => prev - 1);
        }, 28);
      } else if (prefixIndex > 0) {
        timeout = setTimeout(() => {
          setPrefixIndex((prev) => prev - 1);
        }, 20);
      } else {
        setPhase('PAUSE_RESTART');
      }
    } else if (phase === 'PAUSE_RESTART') {
      timeout = setTimeout(() => {
        setWordIndex(0);
        setCharIndex(0);
        setPrefixIndex(0);
        setPhase('TYPING_PREFIX');
      }, 450);
    }

    return () => clearTimeout(timeout);
  }, [phase, prefixIndex, charIndex, wordIndex]);

  const prefixText = PREFIX.slice(0, prefixIndex);
  const wordText = WORDS[wordIndex].slice(0, charIndex);

  return (
    <p className="min-h-[1.7em] font-mono text-[13.5px] sm:text-[15px]">
      <span>{prefixText}</span>
      <span className={`${themeClasses.accentText} font-semibold`}>{wordText}</span>
      <span
        className={`inline-block w-[2px] h-[1.1em] ml-0.5 align-middle animate-cursor ${themeClasses.caret}`}
      />
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECT CARD COMPONENT                                            */
/* ------------------------------------------------------------------ */
function ProjectCard({ project, onOpen, themeClasses, isPaper }) {
  return (
    <article
      onClick={() => onOpen(project.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project.id);
        }
      }}
      role="button"
      tabIndex={0}
      className={`relative rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer group flex flex-col justify-between overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.projectCardBg} ${themeClasses.projectCardHover}`}
    >
      {/* Subtle top edge accent highlight on hover */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          isPaper
            ? 'bg-gradient-to-r from-transparent via-sky-500/60 to-transparent'
            : 'bg-gradient-to-r from-transparent via-sky-400/60 to-transparent'
        }`}
      />

      <div>
        {/* Meta Top Row */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`text-[11px] font-mono font-semibold ${themeClasses.accentText}`}>
              {project.number}
            </span>
            <span className={`text-[11px] opacity-30 ${themeClasses.meta}`}>/</span>
            <span className={`text-[11px] font-mono uppercase tracking-[0.08em] truncate ${themeClasses.meta}`}>
              {project.category}
            </span>
          </div>

          <span
            className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border transition-all duration-200 shrink-0 ${
              isPaper
                ? 'border-zinc-200 text-zinc-400 group-hover:border-sky-500/40 group-hover:text-sky-600 group-hover:bg-sky-50/70'
                : 'border-white/[0.08] text-slate-500 group-hover:border-sky-400/40 group-hover:text-sky-400 group-hover:bg-sky-400/10'
            }`}
          >
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
            />
          </span>
        </div>

        {/* Project Title */}
        <h3
          className={`font-heading text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] mb-2 transition-colors ${themeClasses.projectTitle} ${themeClasses.projectTitleHover}`}
        >
          {project.title}
        </h3>

        {/* Project Description */}
        <p className={`text-[13.5px] sm:text-[14.5px] leading-[1.65] ${themeClasses.cardDesc}`}>
          {project.description || project.subtitle}
        </p>
      </div>

      {/* Tech Stack Footer */}
      {(project.techStack || project.mainTech) && (
        <div className={`mt-5 pt-4 border-t ${themeClasses.borderMuted} flex flex-wrap gap-1.5`}>
          {(project.techStack || project.mainTech).map((tech) => (
            <span
              key={tech}
              className={`text-[11px] px-2.5 py-1 rounded-md border font-mono leading-none ${themeClasses.projectTagPill}`}
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN PORTFOLIO COMPONENT                                          */
/* ------------------------------------------------------------------ */
export default function Portfolio() {
  // Navigation & View State: 'posts', 'projects', 'project-detail', 'about', or 'reader'
  const [currentView, setCurrentView] = useState('posts');
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [previousView, setPreviousView] = useState('posts');

  // Command Palette Search State
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchIdx, setActiveSearchIdx] = useState(0);
  const searchInputRef = useRef(null);

  // Copy feedback for code blocks
  const [copiedCode, setCopiedCode] = useState(false);

  // Mobile Navigation Menu State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Theme Mode: 'navy' (obsidian dark) and 'paper' (editorial light)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'paper' || saved === 'navy') return saved;
    }
    return 'navy';
  });

  const isPaper = theme === 'paper';

  // Sync HTML data-theme attribute and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'navy' ? 'paper' : 'navy'));
  };

  // Filtered Projects & Posts
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return POSTS;
    const q = searchQuery.toLowerCase();
    return POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return FEATURED_PROJECTS;
    const q = searchQuery.toLowerCase();
    return FEATURED_PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.problem.toLowerCase().includes(q) ||
        p.solution.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Combined command palette search items
  const searchResults = useMemo(() => {
    const projectItems = filteredProjects.map((p) => ({
      type: 'project',
      id: p.id,
      title: p.title,
      subtitle: p.category,
      description: p.subtitle,
    }));
    const postItems = filteredPosts.map((p) => ({
      type: 'post',
      id: p.id,
      title: p.title,
      subtitle: p.date,
      description: p.description,
    }));
    return [...projectItems, ...postItems];
  }, [filteredProjects, filteredPosts]);

  useEffect(() => {
    setActiveSearchIdx(0);
  }, [searchQuery, searchOpen]);

  const handleGoHome = useCallback(() => {
    setSelectedPostId(null);
    setSelectedProjectId(null);
    setMobileMenuOpen(false);
    setCurrentView('posts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoProjects = useCallback(() => {
    setSelectedPostId(null);
    setSelectedProjectId(null);
    setMobileMenuOpen(false);
    setCurrentView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoAbout = useCallback(() => {
    setSelectedPostId(null);
    setSelectedProjectId(null);
    setMobileMenuOpen(false);
    setCurrentView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenProject = useCallback(
    (projectId) => {
      setPreviousView(currentView);
      setSelectedProjectId(projectId);
      setMobileMenuOpen(false);
      setSearchOpen(false);
      setCurrentView('project-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentView]
  );

  const handleBackFromProject = useCallback(() => {
    setSelectedProjectId(null);
    setCurrentView(previousView === 'projects' ? 'projects' : 'posts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [previousView]);

  const handleOpenPost = useCallback((postId) => {
    setSelectedPostId(postId);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setCopiedCode(false);
    setCurrentView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToPosts = useCallback(() => {
    setSelectedPostId(null);
    setCurrentView('posts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleScrollToPosts = () => {
    const el = document.getElementById('recent-posts');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Keyboard shortcuts: Cmd/Ctrl+K, Escape, and arrow navigation inside modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (!searchOpen) return;

      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveSearchIdx((prev) => (searchResults.length ? (prev + 1) % searchResults.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSearchIdx((prev) =>
          searchResults.length ? (prev - 1 + searchResults.length) % searchResults.length : 0
        );
      } else if (e.key === 'Enter' && searchResults[activeSearchIdx]) {
        e.preventDefault();
        const item = searchResults[activeSearchIdx];
        if (item.type === 'project') {
          handleOpenProject(item.id);
        } else {
          handleOpenPost(item.id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, searchResults, activeSearchIdx, handleOpenProject, handleOpenPost]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const activePost = useMemo(() => {
    return POSTS.find((p) => p.id === selectedPostId) || POSTS[0];
  }, [selectedPostId]);

  const activeProject = useMemo(() => {
    return FEATURED_PROJECTS.find((p) => p.id === selectedProjectId) || FEATURED_PROJECTS[0];
  }, [selectedProjectId]);

  /* ---------------------------------------------------------------- */
  /*  REFINED DESIGN TOKENS (OBSIDIAN DARK & EDITORIAL LIGHT)         */
  /* ---------------------------------------------------------------- */
  const themeClasses = useMemo(() => {
    if (theme === 'paper') {
      return {
        pageBg: 'bg-[#fafafa] bg-architect-grid-light',
        text: 'text-zinc-900',
        headerBg: 'bg-[#fafafa]/85 border-zinc-200/80',
        navLogo: 'text-zinc-950 hover:text-sky-700',
        navLinkActive: 'text-sky-700 bg-sky-50/90 font-medium',
        navLinkInactive: 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80',
        navIcon: 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80 border-zinc-200/90',
        border: 'border-zinc-200/90',
        borderMuted: 'border-zinc-200/75',
        headline: 'text-zinc-950',
        handleText: 'text-sky-700',
        rssIcon: 'text-zinc-400 hover:text-sky-600 hover:bg-sky-50 border-zinc-200/80',
        profileDesc: 'text-zinc-600',
        socialIcon:
          'text-zinc-600 bg-white border-zinc-200/90 hover:text-sky-700 hover:border-sky-500/40 hover:bg-sky-50/40 shadow-[0_1px_2px_rgba(0,0,0,0.03)]',
        socialIconSubtle: 'text-zinc-500 hover:text-sky-700',
        postTitle: 'text-zinc-950 group-hover:text-sky-700',
        meta: 'text-zinc-500',
        metaAccent: 'text-sky-700',
        desc: 'text-zinc-600',
        cardDesc: 'text-zinc-600',
        accentText: 'text-sky-700',
        accentLink: 'text-sky-700 hover:text-sky-800',
        caret: 'bg-sky-600',
        cardBg: 'bg-white border-zinc-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)]',
        surfaceSubtle: 'bg-zinc-100/70 border-zinc-200/80',
        codeBox: 'bg-[#0f141e] border-zinc-800/80 text-slate-200',
        codeHeader: 'bg-[#161c28] border-white/[0.08] text-slate-400',
        tagPill: 'bg-zinc-100 border-zinc-200/90 text-zinc-700',
        statusBadge: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        mobileDrawer: 'bg-white/95 border-zinc-200',
        mobileItemActive: 'text-sky-700 font-medium bg-sky-50',
        mobileItemInactive: 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100/70',
        mobileSubText: 'text-zinc-600 hover:text-sky-700',
        footer: 'text-zinc-500',
        projectCardBg: 'bg-white border-zinc-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)]',
        projectCardHover:
          'hover:-translate-y-0.5 hover:border-sky-500/45 hover:shadow-[0_12px_30px_-10px_rgba(2,132,199,0.14)]',
        projectTitle: 'text-zinc-950',
        projectTitleHover: 'group-hover:text-sky-700',
        projectTagPill: 'bg-zinc-50 border-zinc-200/90 text-zinc-600',
        postRowBase: 'bg-white/75 border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)]',
        postRowHover: 'hover:bg-white hover:border-sky-500/40 hover:shadow-[0_10px_26px_-10px_rgba(2,132,199,0.12)]',
        primaryBtn: 'bg-zinc-950 hover:bg-zinc-800 text-white shadow-sm',
        secondaryBtn:
          'bg-white hover:bg-zinc-50 text-zinc-800 border-zinc-200/90 hover:border-zinc-300 shadow-[0_1px_2px_rgba(0,0,0,0.03)]',
        metricCard: 'bg-white border-zinc-200/90 text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.02)]',
        avatarRing: 'ring-1 ring-zinc-900/10 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.22)]',
        modalSurface: 'bg-white border-zinc-200 shadow-2xl',
        modalItemActive: 'bg-sky-50/90 text-zinc-950',
        modalItemInactive: 'text-zinc-700 hover:bg-zinc-50',
        kbdPill: 'bg-zinc-100 border-zinc-200 text-zinc-500',
      };
    }

    return {
      pageBg: 'bg-[#202838] bg-architect-grid-dark',
      text: 'text-slate-100',
      headerBg: 'bg-[#202838]/85 border-white/[0.09]',
      navLogo: 'text-slate-100 hover:text-sky-400',
      navLinkActive: 'text-sky-400 bg-sky-400/10 font-medium',
      navLinkInactive: 'text-slate-300 hover:text-white hover:bg-white/[0.06]',
      navIcon: 'text-slate-300 hover:text-white hover:bg-white/[0.06] border-white/[0.1]',
      border: 'border-white/[0.1]',
      borderMuted: 'border-white/[0.08]',
      headline: 'text-slate-50',
      handleText: 'text-sky-400',
      rssIcon: 'text-slate-400 hover:text-sky-400 hover:bg-sky-400/10 border-white/[0.1]',
      profileDesc: 'text-slate-300',
      socialIcon:
        'text-slate-300 bg-[#252f42] border-white/[0.1] hover:text-sky-400 hover:border-sky-400/45 hover:bg-[#2a364d]',
      socialIconSubtle: 'text-slate-400 hover:text-sky-400',
      postTitle: 'text-slate-50 group-hover:text-sky-400',
      meta: 'text-slate-400',
      metaAccent: 'text-sky-400',
      desc: 'text-slate-200',
      cardDesc: 'text-slate-300/90',
      accentText: 'text-sky-400',
      accentLink: 'text-sky-400 hover:text-sky-300',
      caret: 'bg-sky-400',
      cardBg: 'bg-[#252f42]/90 border-white/[0.09]',
      surfaceSubtle: 'bg-[#1b2333] border-white/[0.08]',
      codeBox: 'bg-[#161d2b] border-white/[0.1] text-slate-200',
      codeHeader: 'bg-[#1c2436] border-white/[0.08] text-slate-400',
      tagPill: 'bg-[#1b2333] border-white/[0.09] text-slate-200',
      statusBadge: 'bg-emerald-400/10 border-emerald-400/25 text-emerald-300',
      mobileDrawer: 'bg-[#1c2434]/95 border-white/[0.09]',
      mobileItemActive: 'text-sky-400 font-medium bg-sky-400/10',
      mobileItemInactive: 'text-slate-200 hover:text-white hover:bg-white/[0.06]',
      mobileSubText: 'text-slate-300 hover:text-sky-400',
      footer: 'text-slate-400',
      projectCardBg: 'bg-[#252f42]/90 border-white/[0.09]',
      projectCardHover:
        'hover:-translate-y-0.5 hover:border-sky-400/45 hover:bg-[#2a354b] hover:shadow-[0_14px_34px_-12px_rgba(15,23,42,0.55)]',
      projectTitle: 'text-slate-50',
      projectTitleHover: 'group-hover:text-sky-400',
      projectTagPill: 'bg-[#1b2333] border-white/[0.08] text-slate-200',
      postRowBase: 'bg-[#252f42]/80 border-white/[0.09]',
      postRowHover: 'hover:bg-[#2a354b] hover:border-sky-400/40',
      primaryBtn: 'bg-sky-400 hover:bg-sky-300 text-[#0f172a] font-semibold',
      secondaryBtn:
        'bg-[#252f42] hover:bg-[#2c384f] text-slate-100 border-white/[0.11] hover:border-white/[0.2]',
      metricCard: 'bg-[#252f42]/90 border-white/[0.09] text-slate-100',
      avatarRing: 'ring-1 ring-white/[0.16] shadow-[0_16px_40px_-14px_rgba(0,0,0,0.65)]',
      modalSurface: 'bg-[#1e2636] border-white/[0.12] shadow-[0_24px_70px_rgba(0,0,0,0.55)]',
      modalItemActive: 'bg-sky-400/15 text-white',
      modalItemInactive: 'text-slate-300 hover:bg-white/[0.05]',
      kbdPill: 'bg-[#283247] border-white/[0.1] text-slate-300',
    };
  }, [theme]);

  const calendarTheme = useMemo(
    () => ({
      light: ['#ebedf0', '#bae6fd', '#38bdf8', '#0284c7', '#075985'],
      dark: ['#1a2130', '#0c4a6e', '#0369a1', '#0ea5e9', '#38bdf8'],
    }),
    []
  );

  return (
    <div className={`min-h-screen flex flex-col ${themeClasses.pageBg} ${themeClasses.text} font-sans transition-colors duration-200`}>
      {/* ------------------------------------------------------------ */}
      {/* STICKY ARCHITECTURAL HEADER                                  */}
      {/* ------------------------------------------------------------ */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${themeClasses.headerBg}`}>
        <div className="max-w-[900px] mx-auto px-5 sm:px-8 h-[64px] sm:h-[68px] flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <button
            onClick={handleGoHome}
            className={`inline-flex items-center text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-lg py-1 ${themeClasses.navLogo}`}
          >
            <span className="font-heading text-[17px] sm:text-[18.5px] font-bold tracking-[-0.02em] leading-none">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop Navigation + Controls */}
          <nav className="hidden sm:flex items-center gap-1.5 shrink-0" aria-label="Primary navigation">
            <button
              onClick={handleGoProjects}
              className={`px-3 py-1.5 rounded-lg text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${
                currentView === 'projects' || currentView === 'project-detail'
                  ? themeClasses.navLinkActive
                  : themeClasses.navLinkInactive
              }`}
            >
              Projects
            </button>

            <button
              onClick={handleGoAbout}
              className={`px-3 py-1.5 rounded-lg text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${
                currentView === 'about'
                  ? themeClasses.navLinkActive
                  : themeClasses.navLinkInactive
              }`}
            >
              About
            </button>

            <div className={`w-[1px] h-4 mx-1.5 ${isPaper ? 'bg-zinc-200' : 'bg-white/10'}`} aria-hidden="true" />

            {/* Search Icon Button */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search Posts"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.navIcon}`}
              title="Search"
            >
              <Search size={15} />
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.navIcon}`}
              title={isPaper ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            >
              {isPaper ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${themeClasses.navIcon}`}
            >
              <Search size={16} />
            </button>
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${themeClasses.navIcon}`}
            >
              {isPaper ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${themeClasses.navIcon}`}
            >
              {mobileMenuOpen ? <X size={17} strokeWidth={2} /> : <Menu size={17} strokeWidth={2} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className={`sm:hidden border-t backdrop-blur-md px-5 py-3 space-y-1.5 animate-fade-in ${themeClasses.mobileDrawer}`}>
            <button
              onClick={handleGoProjects}
              className={`w-full text-left py-2.5 px-3 rounded-lg text-[14.5px] transition-colors cursor-pointer ${
                currentView === 'projects' || currentView === 'project-detail'
                  ? themeClasses.mobileItemActive
                  : themeClasses.mobileItemInactive
              }`}
            >
              Projects
            </button>

            <button
              onClick={handleGoAbout}
              className={`w-full text-left py-2.5 px-3 rounded-lg text-[14.5px] transition-colors cursor-pointer ${
                currentView === 'about'
                  ? themeClasses.mobileItemActive
                  : themeClasses.mobileItemInactive
              }`}
            >
              About
            </button>
          </div>
        )}
      </header>

      {/* ------------------------------------------------------------ */}
      {/* COMMAND PALETTE SEARCH MODAL (⌘K / Ctrl+K)                   */}
      {/* ------------------------------------------------------------ */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search portfolio"
        >
          <div
            className={`w-full max-w-[580px] rounded-2xl border overflow-hidden ${themeClasses.modalSurface}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className={`px-4 py-3.5 flex items-center gap-3 border-b ${themeClasses.borderMuted}`}>
              <Search size={16} className={`${themeClasses.accentText} shrink-0`} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by keyword, stack or title..."
                className={`w-full bg-transparent outline-none text-[14px] sm:text-[15px] font-sans ${
                  isPaper ? 'text-zinc-900 placeholder:text-zinc-400' : 'text-slate-100 placeholder:text-slate-500'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className={`text-[12px] font-mono px-2 py-0.5 rounded border cursor-pointer shrink-0 ${themeClasses.kbdPill}`}
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className={`p-1 rounded-md cursor-pointer shrink-0 ${themeClasses.meta} hover:opacity-100`}
              >
                <X size={16} />
              </button>
            </div>

            {/* Live Search Results */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {searchResults.length > 0 ? (
                <div className="space-y-1">
                  {searchResults.map((item, idx) => {
                    const isActive = idx === activeSearchIdx;
                    return (
                      <button
                        key={`${item.type}-${item.id}`}
                        onMouseEnter={() => setActiveSearchIdx(idx)}
                        onClick={() =>
                          item.type === 'project'
                            ? handleOpenProject(item.id)
                            : handleOpenPost(item.id)
                        }
                        className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          isActive ? themeClasses.modalItemActive : themeClasses.modalItemInactive
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span
                              className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border ${themeClasses.tagPill}`}
                            >
                              {item.type === 'project' ? 'Project' : 'Article'}
                            </span>
                            <span className={`text-[11.5px] font-mono truncate ${themeClasses.meta}`}>
                              {item.subtitle}
                            </span>
                          </div>
                          <div className="text-[14px] font-medium truncate">{item.title}</div>
                          <div className={`text-[12.5px] truncate mt-0.5 ${themeClasses.meta}`}>
                            {item.description}
                          </div>
                        </div>
                        <ArrowUpRight size={15} className={`shrink-0 mt-1 ${isActive ? themeClasses.accentText : 'opacity-40'}`} />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className={`py-10 text-center text-[13.5px] font-mono ${themeClasses.meta}`}>
                  No results found matching "{searchQuery}".
                </div>
              )}
            </div>

            {/* Modal Footer Hints */}
            <div className={`px-4 py-2.5 border-t ${themeClasses.borderMuted} flex items-center justify-between text-[11px] font-mono ${themeClasses.meta}`}>
              <div className="flex items-center gap-3">
                <span>
                  <kbd className={`px-1.5 py-0.5 rounded border mr-1 ${themeClasses.kbdPill}`}>↑↓</kbd>
                  navigate
                </span>
                <span>
                  <kbd className={`px-1.5 py-0.5 rounded border mr-1 ${themeClasses.kbdPill}`}>↵</kbd>
                  open
                </span>
              </div>
              <span>
                <kbd className={`px-1.5 py-0.5 rounded border mr-1 ${themeClasses.kbdPill}`}>esc</kbd>
                close
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------ */}
      {/* MAIN CONTENT CONTAINER (900PX MAX-WIDTH)                     */}
      {/* ------------------------------------------------------------ */}
      <div className="flex-1 w-full max-w-[900px] mx-auto">
        {/* ========================================================== */}
        {/* VIEW 1: HOME PAGE                                          */}
        {/* ========================================================== */}
        {currentView === 'posts' && (
          <div className="animate-fade-up">
            {/* HERO / PROFILE SECTION */}
            <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 px-5 sm:px-8 flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-7 sm:gap-10">
              {/* Studio Portrait Avatar */}
              <div className="relative shrink-0">
                <div
                  className={`relative rounded-full p-[3px] ${
                    isPaper
                      ? 'bg-gradient-to-b from-zinc-200 to-zinc-300/70'
                      : 'bg-gradient-to-b from-white/20 via-white/[0.06] to-transparent'
                  }`}
                >
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className={`w-[154px] h-[154px] sm:w-[174px] sm:h-[174px] rounded-full object-cover object-top select-none ${themeClasses.avatarRing}`}
                  />
                </div>
              </div>

              {/* Intro Information */}
              <div className="flex-1 min-w-0 flex flex-col items-center sm:items-start text-center sm:text-left w-full">
                {/* Headline + RSS Trigger */}
                <div className="flex items-center justify-center sm:justify-start gap-2.5">
                  <h1
                    className={`font-heading text-[28px] sm:text-[34px] md:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.15] ${themeClasses.headline}`}
                  >
                    Hi, I'm{' '}
                    <span className={`inline-block ${themeClasses.handleText}`}>
                      <span className="font-semibold opacity-80">@</span>
                      {PROFILE.handle.replace(/^@/, '')}
                    </span>
                    .
                  </h1>
                  <button
                    onClick={handleScrollToPosts}
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.rssIcon}`}
                    title="Latest Blog Posts"
                    aria-label="Jump to Latest Blog Posts"
                  >
                    <Rss size={14} className="stroke-[2.2]" />
                  </button>
                </div>

                {/* Description lines */}
                <div
                  className={`mt-3.5 space-y-1 text-[14.5px] sm:text-[15.5px] leading-[1.65] max-w-[480px] sm:max-w-[540px] ${themeClasses.profileDesc}`}
                >
                  <p className={`font-medium ${isPaper ? 'text-zinc-800' : 'text-slate-200'}`}>
                    {PROFILE.descriptionLines[0]}
                  </p>
                  <TypewriterLine themeClasses={themeClasses} />
                  <p>{PROFILE.descriptionLines[1]}</p>
                </div>

                {/* Social Action Buttons */}
                <div className="mt-5 flex items-center justify-center sm:justify-start gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`group inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.socialIcon}`}
                    title="GitHub Profile"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={18} className="w-[18px] h-[18px]" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`group inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.socialIcon}`}
                    title="LinkedIn Profile"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={18} className="w-[18px] h-[18px]" />
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`group inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.socialIcon}`}
                    title={`Send email to ${PROFILE.email}`}
                    aria-label="Email"
                  >
                    <Mail size={18} className="w-[18px] h-[18px]" strokeWidth={1.9} />
                  </a>
                </div>
              </div>
            </section>

            {/* Hairline Divider */}
            <div className="px-5 sm:px-8">
              <div className={`border-t ${themeClasses.border}`} />
            </div>

            {/* ====================================================== */}
            {/* 02 FEATURED PROJECTS SECTION                           */}
            {/* ====================================================== */}
            <section id="featured-projects" className="py-12 sm:py-16 px-5 sm:px-8 text-left">
              <div className="mb-7 sm:mb-9 flex items-baseline justify-between gap-4">
                <h2 className={`font-heading text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] ${themeClasses.headline}`}>
                  Featured Projects
                </h2>
                <button
                  onClick={handleGoProjects}
                  className={`hidden sm:inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-colors cursor-pointer group shrink-0 whitespace-nowrap`}
                >
                  <span>all projects</span>
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {FEATURED_PROJECTS.slice(0, 2).map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpen={handleOpenProject}
                    themeClasses={themeClasses}
                    isPaper={isPaper}
                  />
                ))}
              </div>

              {/* Mobile All Projects Link */}
              <div className="mt-5 sm:hidden flex justify-end">
                <button
                  onClick={handleGoProjects}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} cursor-pointer group`}
                >
                  <span>all projects</span>
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </section>

            {/* Hairline Divider */}
            <div className="px-5 sm:px-8">
              <div className={`border-t ${themeClasses.border}`} />
            </div>

            {/* ====================================================== */}
            {/* 03 TECH STACK / WHAT I BUILD WITH                      */}
            {/* ====================================================== */}
            <TechStackSection themeClasses={themeClasses} theme={theme} />

            {/* Hairline Divider */}
            <div className="px-5 sm:px-8">
              <div className={`border-t ${themeClasses.border}`} />
            </div>

            {/* ====================================================== */}
            {/* 04 LATEST BLOG POSTS SECTION                           */}
            {/* ====================================================== */}
            <section id="recent-posts" className="py-12 sm:py-16 px-5 sm:px-8 text-left">
              <div className="mb-7 sm:mb-9">
                <h2 className={`font-heading text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] ${themeClasses.headline}`}>
                  Latest Blog Posts
                </h2>
              </div>

              <div className="flex flex-col gap-3.5">
                {POSTS.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => handleOpenPost(post.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenPost(post.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className={`group rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 ${themeClasses.postRowBase} ${themeClasses.postRowHover}`}
                  >
                    {/* Metadata Row */}
                    <div className={`flex flex-wrap items-center gap-2 text-[12px] font-mono ${themeClasses.meta} mb-2`}>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} className="shrink-0 opacity-75" />
                        <span>{post.date}</span>
                      </span>
                      {post.category && (
                        <>
                          <span className="opacity-35">·</span>
                          <span className={`${themeClasses.metaAccent} font-medium`}>{post.category}</span>
                        </>
                      )}
                    </div>

                    {/* Title + Directional Cue */}
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        className={`font-heading text-[17px] sm:text-[19px] font-semibold tracking-[-0.015em] leading-snug transition-colors ${themeClasses.postTitle}`}
                      >
                        {post.title}
                      </h3>
                      <ArrowUpRight
                        size={17}
                        className={`shrink-0 mt-1 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ${themeClasses.accentText}`}
                      />
                    </div>

                    {/* Excerpt */}
                    <p className={`mt-2 text-[14px] sm:text-[15px] leading-[1.65] max-w-[68ch] ${themeClasses.cardDesc}`}>
                      {post.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ========================================================== */}
        {/* VIEW 2: ALL PROJECTS PAGE                                  */}
        {/* ========================================================== */}
        {currentView === 'projects' && (
          <section className="py-10 sm:py-14 px-5 sm:px-8 space-y-8 text-left animate-fade-up">
            <div>
              <button
                onClick={handleGoHome}
                aria-label="Back to home"
                className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer`}
              >
                <ArrowLeft size={15} />
                <span>Home</span>
              </button>
            </div>

            <div className={`space-y-2.5 border-b ${themeClasses.borderMuted} pb-6`}>
              <h1 className={`font-heading text-[28px] sm:text-[34px] font-extrabold tracking-[-0.03em] ${themeClasses.headline}`}>
                All Projects
              </h1>
              <p className={`text-[14.5px] sm:text-[15.5px] max-w-[60ch] leading-relaxed ${themeClasses.meta}`}>
                Production AI systems, intelligent pipelines, and low-latency backends.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {FEATURED_PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={handleOpenProject}
                  themeClasses={themeClasses}
                  isPaper={isPaper}
                />
              ))}
            </div>

            <div className={`pt-6 border-t ${themeClasses.borderMuted}`}>
              <button
                onClick={handleGoHome}
                className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer`}
              >
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </button>
            </div>
          </section>
        )}

        {/* ========================================================== */}
        {/* VIEW 3: PROJECT DETAIL CASE STUDY                          */}
        {/* ========================================================== */}
        {currentView === 'project-detail' && activeProject && (
          <main className="py-10 sm:py-14 px-5 sm:px-8 space-y-9 text-left animate-fade-up">
            {/* Top Back Navigation */}
            <div>
              <button
                onClick={handleBackFromProject}
                className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer`}
              >
                <ArrowLeft size={15} />
                <span>{previousView === 'projects' ? 'Back to Projects' : 'Back to Home'}</span>
              </button>
            </div>

            {/* Project Header */}
            <div className={`space-y-4 border-b ${themeClasses.borderMuted} pb-7`}>
              <div className="flex flex-wrap items-center gap-2.5 text-[11.5px] font-mono">
                <span className={`font-semibold ${themeClasses.accentText}`}>
                  {activeProject.number}
                </span>
                <span className={`opacity-35 ${themeClasses.meta}`}>/</span>
                <span className={`uppercase tracking-[0.08em] ${themeClasses.meta}`}>
                  {activeProject.category}
                </span>
                {activeProject.status && (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-medium ${themeClasses.statusBadge}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span>{activeProject.status}</span>
                  </span>
                )}
              </div>

              <h1 className={`font-heading text-[28px] sm:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.15] ${themeClasses.projectTitle}`}>
                {activeProject.title}
              </h1>

              <p className={`text-[15px] sm:text-[17px] leading-[1.6] max-w-[64ch] ${themeClasses.meta}`}>
                {activeProject.subtitle}
              </p>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13.5px] transition-all duration-150 cursor-pointer ${themeClasses.primaryBtn}`}
                  >
                    <GithubIcon size={15} />
                    <span>View Source</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}

                {activeProject.articleId && (
                  <button
                    onClick={() => handleOpenPost(activeProject.articleId)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-[13.5px] font-medium transition-all duration-150 cursor-pointer ${themeClasses.secondaryBtn}`}
                  >
                    <FileText size={15} />
                    <span>Read Article</span>
                  </button>
                )}
              </div>
            </div>

            {/* Key Metrics Strip */}
            {activeProject.metrics && activeProject.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeProject.metrics.map((metric, mIdx) => (
                  <div
                    key={mIdx}
                    className={`px-4 py-3.5 rounded-xl border font-mono text-[12.5px] sm:text-[13px] font-medium flex items-center gap-2.5 ${themeClasses.metricCard}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isPaper ? 'bg-sky-600' : 'bg-sky-400'}`} />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Problem & Solution Side-by-Side Editorial Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {activeProject.problem && (
                <div className={`rounded-2xl border p-5 sm:p-6 space-y-2.5 ${themeClasses.cardBg}`}>
                  <h2 className={`text-[11.5px] font-mono uppercase font-semibold tracking-[0.12em] ${themeClasses.meta}`}>
                    Problem
                  </h2>
                  <p className={`text-[14.5px] sm:text-[15px] leading-[1.75] ${themeClasses.desc}`}>
                    {activeProject.problem}
                  </p>
                </div>
              )}

              {activeProject.solution && (
                <div className={`rounded-2xl border p-5 sm:p-6 space-y-2.5 ${themeClasses.cardBg}`}>
                  <h2 className={`text-[11.5px] font-mono uppercase font-semibold tracking-[0.12em] ${themeClasses.accentText}`}>
                    Solution
                  </h2>
                  <p className={`text-[14.5px] sm:text-[15px] leading-[1.75] ${themeClasses.desc}`}>
                    {activeProject.solution}
                  </p>
                </div>
              )}
            </div>

            {/* Pipeline Flow Connected Stepper */}
            {activeProject.pipelineSteps && (
              <div className="space-y-4">
                <div className={`flex items-center gap-2 text-[11.5px] font-mono uppercase font-semibold tracking-[0.12em] ${themeClasses.accentText}`}>
                  <Workflow size={14} />
                  <h2>Pipeline Flow</h2>
                </div>

                <div className={`rounded-2xl border p-4 sm:p-5 ${themeClasses.cardBg}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2.5">
                    {activeProject.pipelineSteps.map((s, idx) => (
                      <div
                        key={s.step}
                        className={`relative rounded-xl border p-3.5 flex sm:flex-col items-start gap-3 sm:gap-2 ${themeClasses.surfaceSubtle}`}
                      >
                        <div className="flex items-center justify-between sm:w-full shrink-0">
                          <span
                            className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${themeClasses.tagPill}`}
                          >
                            {s.step}
                          </span>
                          {idx < activeProject.pipelineSteps.length - 1 && (
                            <ArrowRight
                              size={13}
                              className={`hidden sm:block opacity-35 ${themeClasses.meta}`}
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-[13.5px] font-heading font-semibold ${themeClasses.headline}`}>
                            {s.label}
                          </div>
                          <div className={`text-[12px] leading-[1.5] mt-1 ${themeClasses.meta}`}>
                            {s.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* System Architecture Diagram (Existing Content) */}
            {activeProject.architectureDiagram && (
              <div className="space-y-3">
                <div className={`flex items-center gap-2 text-[11.5px] font-mono uppercase font-semibold tracking-[0.12em] ${themeClasses.meta}`}>
                  <Terminal size={14} />
                  <span>Architecture</span>
                </div>
                <div className={`rounded-2xl border overflow-hidden ${themeClasses.codeBox}`}>
                  <div className={`px-4 py-2.5 border-b flex items-center justify-between text-[11.5px] font-mono ${themeClasses.codeHeader}`}>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="opacity-75">{activeProject.id}.arch</span>
                  </div>
                  <div className="p-4 sm:p-5 overflow-x-auto">
                    <pre className="font-mono text-[11.5px] sm:text-[12.5px] leading-[1.55] text-sky-300/95 whitespace-pre">
                      {activeProject.architectureDiagram}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* Complete Tech Stack */}
            <div className="space-y-3">
              <div className={`flex items-center gap-2 text-[11.5px] font-mono font-semibold uppercase tracking-[0.12em] ${themeClasses.meta}`}>
                <Boxes size={14} />
                <span>Complete Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`text-[12px] px-3 py-1.5 rounded-lg font-mono border ${themeClasses.projectTagPill}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className={`pt-6 border-t ${themeClasses.borderMuted} flex flex-wrap items-center justify-between gap-4`}>
              <button
                onClick={handleBackFromProject}
                className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer`}
              >
                <ArrowLeft size={15} />
                <span>{previousView === 'projects' ? 'Back to Projects' : 'Back to Home'}</span>
              </button>

              <div className="flex items-center gap-4">
                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink}`}
                  >
                    <GithubIcon size={14} />
                    <span>View Source</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {activeProject.articleId && (
                  <button
                    onClick={() => handleOpenPost(activeProject.articleId)}
                    className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} cursor-pointer`}
                  >
                    <FileText size={14} />
                    <span>Read Article</span>
                  </button>
                )}
              </div>
            </div>
          </main>
        )}

        {/* ========================================================== */}
        {/* VIEW 4: FULL POST ARTICLE READER                           */}
        {/* ========================================================== */}
        {currentView === 'reader' && activePost && (
          <main className="py-10 sm:py-14 px-5 sm:px-8 space-y-8 text-left animate-fade-up">
            {/* Back button */}
            <div>
              <button
                onClick={handleBackToPosts}
                aria-label="Back to home"
                className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer`}
              >
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </button>
            </div>

            {/* Article Header */}
            <header className={`space-y-4 border-b ${themeClasses.borderMuted} pb-7`}>
              <div className={`flex flex-wrap items-center gap-2.5 text-[12.5px] font-mono ${themeClasses.meta}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  <span>{activePost.date}</span>
                </span>
                <span className="opacity-35">·</span>
                <span className={`px-2.5 py-0.5 rounded-full border text-[11.5px] ${themeClasses.tagPill}`}>
                  {activePost.category}
                </span>
              </div>

              <h1 className={`font-heading text-[26px] sm:text-[34px] font-extrabold tracking-[-0.03em] leading-[1.2] ${themeClasses.headline}`}>
                {activePost.title}
              </h1>
            </header>

            {/* Article Prose */}
            <div className={`max-w-[68ch] text-[15.5px] sm:text-[16.5px] leading-[1.8] space-y-5 ${themeClasses.desc}`}>
              {activePost.fullContent?.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            {/* Code Snippet Block (Existing Content) */}
            {activePost.codeSnippet && (
              <div className={`rounded-2xl border overflow-hidden ${themeClasses.codeBox}`}>
                <div className={`px-4 py-2.5 border-b flex items-center justify-between text-[12px] font-mono ${themeClasses.codeHeader}`}>
                  <div className="flex items-center gap-2">
                    <Code2 size={14} className="text-sky-400" />
                    <span>python</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(activePost.codeSnippet)}
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/10 text-slate-300 transition-colors cursor-pointer"
                    aria-label="Copy code snippet"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={13} className="text-emerald-400" />
                        <span className="text-emerald-400 text-[11.5px]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span className="text-[11.5px]">Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 sm:p-5 overflow-x-auto">
                  <pre className="font-mono text-[12.5px] sm:text-[13.5px] leading-[1.7] text-slate-200 whitespace-pre">
                    <code>{activePost.codeSnippet}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Key Highlights Callout Card */}
            {activePost.highlights && (
              <div className={`rounded-2xl border p-5 sm:p-6 space-y-3.5 ${themeClasses.cardBg}`}>
                <h2 className={`font-mono text-[11.5px] uppercase font-semibold tracking-[0.12em] ${themeClasses.accentText}`}>
                  Key Highlights
                </h2>
                <ul className={`space-y-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.65] ${themeClasses.desc}`}>
                  {activePost.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className={`font-mono font-bold mt-[1px] ${themeClasses.accentText}`}>›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags & GitHub Link */}
            <div className={`pt-6 flex flex-wrap items-center justify-between gap-4 border-t ${themeClasses.borderMuted}`}>
              <div className="flex flex-wrap gap-2">
                {activePost.tags?.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[12px] px-2.5 py-1 rounded-md border font-mono ${themeClasses.tagPill}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {activePost.github && (
                <a
                  href={activePost.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-[13.5px] font-medium transition-colors ${themeClasses.secondaryBtn}`}
                >
                  <GithubIcon size={15} />
                  <span>View on GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            {/* Bottom Back Button */}
            <div className={`pt-5 border-t ${themeClasses.borderMuted}`}>
              <button
                onClick={handleBackToPosts}
                className={`inline-flex items-center gap-1.5 text-[13px] font-mono ${themeClasses.accentLink} transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer`}
              >
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </button>
            </div>
          </main>
        )}

        {/* ========================================================== */}
        {/* VIEW 5: ABOUT PAGE                                         */}
        {/* ========================================================== */}
        {currentView === 'about' && (
          <main className="py-10 sm:py-14 px-5 sm:px-8 text-left animate-fade-up">
            <h1 className={`font-heading text-[28px] sm:text-[34px] font-extrabold tracking-[-0.03em] ${themeClasses.headline} mb-7 sm:mb-9`}>
              About
            </h1>

            {/* Editorial Portrait + Biography */}
            <div className="flex flex-col sm:flex-row items-start gap-7 sm:gap-9">
              {/* Portrait Frame */}
              <div className="w-full sm:w-auto shrink-0 max-w-[360px] sm:max-w-none">
                <div
                  className={`rounded-2xl p-[3px] ${
                    isPaper
                      ? 'bg-gradient-to-b from-zinc-200 to-zinc-300/60'
                      : 'bg-gradient-to-b from-white/15 via-white/[0.05] to-transparent'
                  }`}
                >
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className={`w-full sm:w-[225px] md:w-[250px] aspect-[4/5] sm:aspect-[3/4] object-cover object-top rounded-[13px] select-none ${themeClasses.avatarRing}`}
                  />
                </div>
              </div>

              {/* Bio Copy */}
              <div className={`w-full flex-1 min-w-0 space-y-4 text-[15px] sm:text-[16px] leading-[1.75] ${themeClasses.desc}`}>
                <p className={`font-medium text-[16px] sm:text-[17px] ${themeClasses.headline}`}>
                  Backend AI Engineer focused on building intelligent applications and reliable backend systems.
                </p>
                <p>
                  I enjoy exploring how modern technologies can solve real-world problems and developing practical applications that combine software engineering with AI.
                </p>
                <p>
                  I'm continuously learning and working across backend development, AI engineering, and modern software architecture.
                </p>

                <div className={`pt-2`}>
                  <p>
                    <strong className={`font-semibold ${themeClasses.headline}`}>Technical Interests:</strong>{' '}
                    Backend Engineering, Artificial Intelligence, Machine Learning, LLM Applications, and Agentic AI.
                  </p>
                </div>

                {/* Education Card Row */}
                <div className={`mt-2 pt-5 border-t ${themeClasses.borderMuted}`}>
                  <div className={`flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-[0.12em] font-semibold ${themeClasses.accentText} mb-2`}>
                    <GraduationCap size={14} />
                    <span>Education</span>
                  </div>
                  <p className={`text-[15px] sm:text-[16px] font-medium ${themeClasses.headline}`}>
                    Bachelor of Science in Computer Science
                  </p>
                </div>
              </div>
            </div>

            {/* GitHub Activity Section */}
            <section className={`mt-12 sm:mt-14 pt-10 border-t ${themeClasses.border}`}>
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className={`font-heading text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] ${themeClasses.headline}`}>
                  GitHub Activity
                </h2>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 text-[12.5px] font-mono ${themeClasses.accentLink}`}
                >
                  <span>@{PROFILE.githubUsername}</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <div className={`rounded-2xl border p-4 sm:p-6 ${themeClasses.cardBg}`}>
                <div className="github-calendar-responsive w-full overflow-hidden">
                  <GitHubCalendar
                    username={PROFILE.githubUsername}
                    colorScheme={isPaper ? 'light' : 'dark'}
                    theme={calendarTheme}
                    fontSize={12}
                    blockSize={12}
                    blockMargin={3}
                    showTotalCount={false}
                    showColorLegend={false}
                  />
                </div>
              </div>
            </section>

            {/* Let's Build Something CTA Card */}
            <section className="mt-10 sm:mt-12">
              <div className={`rounded-2xl border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${themeClasses.cardBg}`}>
                <div className="space-y-2.5 max-w-[560px]">
                  <h2 className={`font-heading text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] ${themeClasses.headline}`}>
                    Let's Build Something
                  </h2>
                  <p className={`text-[14.5px] sm:text-[15.5px] leading-[1.7] ${themeClasses.desc}`}>
                    Looking for an AI Backend Engineer to architect low-latency inference pipelines, build custom RAG architectures, or audit AI backend systems? Drop me an inquiry.
                  </p>
                </div>

                <a
                  href={`mailto:${PROFILE.email}`}
                  title={`Send email to ${PROFILE.email}`}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-[13.5px] shrink-0 transition-all duration-150 cursor-pointer ${themeClasses.primaryBtn}`}
                >
                  <Mail size={15} />
                  <span>Contact Me</span>
                </a>
              </div>
            </section>
          </main>
        )}
      </div>

      {/* ------------------------------------------------------------ */}
      {/* UNIFIED EDITORIAL FOOTER                                     */}
      {/* ------------------------------------------------------------ */}
      <footer className="w-full max-w-[900px] mx-auto px-5 sm:px-8 mt-6">
        <div className={`border-t ${themeClasses.border} py-7 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] font-mono ${themeClasses.footer}`}>
          <p className="text-center sm:text-left">
            {currentView === 'about'
              ? `© ${new Date().getFullYear()} ${PROFILE.name} AI Backend Engineer`
              : `© ${new Date().getFullYear()} ${PROFILE.name}`}
          </p>

          <div className="flex items-center gap-3.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center justify-center transition-colors duration-200 cursor-pointer ${themeClasses.socialIconSubtle}`}
              title="GitHub Profile"
              aria-label="GitHub"
            >
              <GithubIcon size={17} className="w-[17px] h-[17px]" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center justify-center transition-colors duration-200 cursor-pointer ${themeClasses.socialIconSubtle}`}
              title="LinkedIn Profile"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={17} className="w-[17px] h-[17px]" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className={`inline-flex items-center justify-center transition-colors duration-200 cursor-pointer ${themeClasses.socialIconSubtle}`}
              title={`Send email to ${PROFILE.email}`}
              aria-label="Email"
            >
              <Mail size={17} className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
