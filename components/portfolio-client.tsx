"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  Bot,
  Brain,
  BriefcaseBusiness,
  Database,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Send,
  Sparkles,
  Terminal,
  Trophy,
  Zap,
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { BootSequence } from "@/components/boot-sequence";
import { NeuralBackdrop } from "@/components/neural-backdrop";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

const ResearchBrain = dynamic(
  () => import("@/components/research-brain").then((mod) => mod.ResearchBrain),
  {
    ssr: false,
    loading: () => (
      <div className="relative grid h-[360px] w-full place-items-center overflow-hidden rounded-lg border border-lab-border bg-lab-panel sm:h-[520px]">
        <div className="absolute inset-0 lab-grid opacity-30" />
        <div className="relative text-center">
          <div className="mx-auto mb-4 size-12 rounded-full border border-lab-cyan/30 jarvis-pulse-ring" />
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-lab-cyan">
            Syncing neural core
          </p>
          <p className="mt-2 font-mono text-[10px] text-lab-muted">Loading inference mesh...</p>
        </div>
      </div>
    ),
  },
);

const skills = [
  ["Machine Learning", "Advanced", "Churn, recommendations, tabular modeling"],
  ["Deep Learning", "Advanced", "CNN image classification, transfer learning"],
  ["Generative AI", "Advanced", "Agents, content workflows, RAG systems"],
  ["LangChain", "Advanced", "Tool-using agents and retrieval pipelines"],
  ["Python", "Advanced", "Modeling, APIs, automation scripts"],
  ["SQL", "Intermediate+", "Analytics, joins, feature extraction"],
  ["Data Analysis", "Advanced", "EDA, visualization, metrics"],
  ["N8N", "Advanced", "Workflow automation and integrations"],
  ["FastAPI", "Intermediate+", "Production ML service endpoints"],
  ["Flask", "Intermediate+", "Model demos and lightweight APIs"],
  ["React", "Intermediate+", "AI product interfaces"],
  ["Next.js", "Intermediate+", "Full-stack AI applications"],
  ["Cloud", "Intermediate", "Deployment, APIs, serverless workflows"],
] as const;

const projects = [
  {
    name: "Agentic AI Churn Prediction",
    problem: "Predicts customer churn and helps companies win back at-risk users with AI-driven retention intelligence.",
    highlights: [
      "Agentic workflow that flags high-risk customers before they leave",
      "Churn prediction powered by trained ML models and customer behavior signals",
      "AI-guided retention recommendations for business teams",
      "Deployed as a live cloud application for real-time decision support",
    ],
    dataset: "Customer subscription, usage, billing, and engagement attributes",
    stack: "Python, Scikit-learn, Gemini AI, TypeScript, Google Cloud Run",
    metric: "Production-ready churn prediction system with agentic AI assistance",
    deployUrl: "https://agentic-ai-churn-prediction-system-684617561077.asia-southeast1.run.app",
    githubUrl: "https://github.com/dreammast/Churn_predition_agentic_AI",
  },
  {
    name: "HireSync AI",
    problem: "An intelligent recruitment platform that automates resume screening and ranks candidates with semantic AI.",
    highlights: [
      "Cloud-based hiring platform built to modernize the full recruitment lifecycle",
      "Uses NLP and transformer-based semantic models for resume understanding",
      "Automates resume screening to remove manual bottlenecks in hiring",
      "Delivers transparent, data-driven, and scalable candidate ranking",
      "Built on real-time cloud infrastructure for production hiring workflows",
    ],
    dataset: "Resumes, job descriptions, candidate profiles, and hiring metadata",
    stack: "TypeScript, React, Groq AI, Supabase, SendGrid, Vercel",
    metric: "End-to-end AI hiring agent with resume parsing, ranking, and outreach automation",
    deployUrl: undefined,
    githubUrl: "https://github.com/dreammast/HireSync_Agent",
  },
  {
    name: "Spendly — Expense Tracker",
    problem: "A smart expense tracker with analytics, spending insights, and proactive budget notifications.",
    highlights: [
      "Track daily expenses with a clean and intuitive finance workflow",
      "Analytics dashboards with graphs for category-wise spending patterns",
      "Visual insights that help users understand where money is going",
      "Smart notifications for budget limits and unusual spending behavior",
      "Designed to help users spend smarter and save more over time",
    ],
    dataset: "User transactions, spending categories, budgets, and notification preferences",
    stack: "React, Analytics Charts, Notifications, Cloud App Platform",
    metric: "Personal finance tracker with visual analytics and alert-driven budgeting",
    deployUrl: "https://sweet-spend-smart-save.base44.app/",
    githubUrl: undefined,
  },
  {
    name: "Unified Agentic AI",
    problem: "A multi-capability AI assistant that reads, summarizes, codes, and stays updated with real-time information.",
    highlights: [
      "Reads documents and files to generate concise, structured summaries",
      "Analyzes codebases across folders and files to understand project context",
      "Detects issues in code and helps regenerate corrected implementations",
      "Fetches up-to-date real-world data for daily assistant-style use",
      "Works as a unified productivity and engineering copilot",
    ],
    dataset: "Documents, code repositories, web data, and user prompt history",
    stack: "Python, Streamlit, LangChain-style agents, LLM APIs",
    metric: "All-in-one agentic assistant for reading, coding, summarizing, and live research",
    deployUrl: "https://unified-agenticai-dushyanthnale.streamlit.app/",
    githubUrl: "https://github.com/dreammast/unified_-agentic_ai",
  },
  {
    name: "ICU Guardian",
    problem: "A resilient ICU medical system prototype for continuous vitals monitoring and real-time clinical alerts.",
    highlights: [
      "Prototype medical operating layer focused on ICU patient safety",
      "Built to handle sensitive user data with resilient system design",
      "Continuously reads ICU monitor streams for live patient vitals",
      "Generates real-time predictions and risk notifications",
      "Sends alerts to doctors, nurses, and patient attendants in time-critical moments",
    ],
    dataset: "ICU vitals, monitor streams, patient records, and alert routing rules",
    stack: "Next.js, TypeScript, Python, Real-time APIs, Render",
    metric: "ICU monitoring prototype with predictive alerts and multi-role notification flow",
    deployUrl: "https://icu-gurdian.onrender.com",
    githubUrl: "https://github.com/dreammast/ICU_GURDIAN",
  },
] as const;

const milestones = [
  ["Education", "AI/ML foundations, statistics, data structures, and software engineering."],
  ["Internships", "Built applied ML prototypes, dashboards, and production-minded demos."],
  ["Projects", "Shipped AI agents, recommendation engines, classifiers, and automation systems."],
  ["Certifications", "Continual learning across ML, cloud, analytics, and generative AI tooling."],
  ["Achievements", "Portfolio centered on deployed product thinking, not isolated notebooks."],
];

const certificates = [
  "Machine Learning Foundations",
  "Deep Learning Specialization",
  "Generative AI Applications",
  "Data Analytics with SQL",
  "Automation and Workflow Design",
];

function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-lab-border bg-lab-surface/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="flex items-center gap-3" aria-label="Dushyanth N home">
          <span className="grid size-9 place-items-center rounded-md border border-lab-cyan/35 bg-lab-cyan/10 text-lab-cyan">
            <Brain size={18} />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-lab-ink">Dushyanth.N</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-md px-3 py-2 text-sm text-lab-muted transition hover:bg-lab-panel hover:text-lab-ink"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Hero({
  bootComplete,
  onNeuralReady,
}: {
  bootComplete: boolean;
  onNeuralReady: () => void;
}) {
  return (
    <section id="hero" className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 lg:pt-24">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={bootComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lab-cyan/25 bg-lab-cyan/10 px-3 py-2 font-mono text-xs uppercase tracking-[0.22em] text-lab-cyan">
            <Sparkles size={14} />
            AI Research Laboratory
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-normal text-lab-ink sm:text-7xl lg:text-8xl">
            Dushyanth N
          </h1>
          <p className="mt-4 text-xl font-medium text-lab-cyan sm:text-2xl">AI/ML Engineer</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-lab-muted sm:text-xl">
            Building intelligent systems, AI agents, automation workflows, and
            production-ready machine learning solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">
                View Projects <ArrowUpRight size={17} />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="/resume.pdf" download="Dushyanth_N_Resume.pdf" aria-label="Download Dushyanth N resume">
                Download Resume <Download size={17} />
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#contact">
                Contact Me <Send size={17} />
              </a>
            </Button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["05", "Lab Projects"],
              ["13", "Core Skills"],
              ["AI", "Product Focus"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-lab-border bg-lab-panel p-4">
                <p className="font-mono text-2xl text-lab-ink">{value}</p>
                <p className="mt-1 text-xs text-lab-muted">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={bootComplete ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative"
        >
          <ResearchBrain onReady={onNeuralReady} />
        </motion.div>
      </div>
    </section>
  );
}

function AboutCore() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ringRef.current) return;
    gsap.fromTo(
      ringRef.current.querySelectorAll(".core-ring"),
      { scale: 0.86, opacity: 0.18 },
      {
        scale: 1,
        opacity: 0.72,
        stagger: 0.16,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: undefined,
      },
    );
  }, []);

  return (
    <Section id="about" eyebrow="AI Core" title="A compact profile, rendered like a system nucleus.">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          ref={ringRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel holo-border relative grid min-h-[420px] place-items-center overflow-hidden rounded-lg p-6"
        >
          <div className="core-ring absolute size-72 rounded-full border border-lab-cyan/35" />
          <div className="core-ring absolute size-52 rounded-full border border-lab-violet/45" />
          <div className="core-ring absolute size-32 rounded-full border border-lab-mint/45" />
          <div className="absolute inset-x-8 top-0 h-40 bg-gradient-to-b from-lab-cyan/10 to-transparent animate-scan" />
          <div className="relative z-10 text-center">
            <div className="mx-auto mb-5 grid size-20 place-items-center rounded-full border border-lab-border bg-lab-panel text-lab-cyan shadow-glow">
              <Bot size={34} />
            </div>
            <h3 className="text-3xl font-semibold">Dushyanth N</h3>
            <p className="mt-2 text-lab-cyan">AI/ML Engineer</p>
          </div>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [MapPin, "Location", "India, open to AI product teams"],
            [GraduationCap, "Education", "Machine learning, data, and engineering foundations"],
            [Network, "Interests", "AI agents, automation, RAG, applied ML"],
            [BriefcaseBusiness, "Role Fit", "AI/ML Engineer, AI Agent Developer, Full Stack AI Developer"],
          ].map(([Icon, title, copy]) => (
            <motion.div
              key={String(title)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-lg border border-lab-border bg-lab-panel p-6"
            >
              <Icon className="mb-5 text-lab-cyan" size={24} />
              <h3 className="text-lg font-semibold text-lab-ink">{title as string}</h3>
              <p className="mt-3 leading-7 text-lab-muted">{copy as string}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function SkillDashboard() {
  return (
    <Section id="skills" eyebrow="Holographic Dashboard" title="Interactive skill clusters for production AI work.">
      <div className="glass-panel relative overflow-hidden rounded-lg p-5 sm:p-8">
        <div className="absolute left-0 right-0 top-16 h-px bg-gradient-to-r from-transparent via-lab-cyan/50 to-transparent" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(([name, level, details], index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.025 }}
              className="group relative min-h-40 rounded-lg border border-lab-border bg-lab-surface/80 p-5 transition hover:border-lab-cyan/60 hover:shadow-glow"
            >
              <span className="absolute right-4 top-4 size-2 rounded-full bg-lab-mint shadow-[0_0_10px_rgba(5,150,105,0.45)]" />
              <div className="mb-6 grid size-11 place-items-center rounded-md border border-lab-cyan/25 bg-lab-cyan/10 text-lab-cyan">
                <Zap size={18} />
              </div>
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-lab-cyan">{level}</p>
              <p className="mt-4 text-sm leading-6 text-lab-muted opacity-0 transition group-hover:opacity-100">
                {details}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function ProjectLab() {
  const [active, setActive] = useState(0);
  const activeProject = projects[active];

  return (
    <Section id="projects" eyebrow="AI Project Laboratory" title="Model cards for systems built around real problems.">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="grid gap-4">
          {projects.map((project, index) => (
            <motion.button
              key={project.name}
              type="button"
              onClick={() => setActive(index)}
              whileHover={{ x: 6 }}
              className={`holo-border group rounded-lg p-[1px] text-left ${active === index ? "shadow-glow" : ""}`}
            >
              <div className="relative overflow-hidden rounded-lg border border-lab-border bg-lab-panel p-5">
                <span className="absolute inset-y-0 left-0 w-px bg-lab-cyan/60 opacity-0 transition group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-muted">
                      Project 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-lab-ink">{project.name}</h3>
                  </div>
                  <ArrowUpRight className="text-lab-cyan" size={20} />
                </div>
                <p className="mt-4 leading-7 text-lab-muted">{project.problem}</p>
              </div>
            </motion.button>
          ))}
        </div>
        <motion.div
          key={activeProject.name}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel sticky top-24 h-fit overflow-hidden rounded-lg p-6 sm:p-8"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-lab-cyan via-lab-violet to-lab-mint" />
          <div className="mb-8 flex items-center justify-between">
            <div className="grid size-14 place-items-center rounded-md border border-lab-cyan/30 bg-lab-cyan/10 text-lab-cyan">
              <Layers3 size={24} />
            </div>
            <span className="rounded-full border border-lab-mint/25 bg-lab-mint/10 px-3 py-1 font-mono text-xs text-lab-mint">
              ACTIVE MODEL CARD
            </span>
          </div>
          <h3 className="text-3xl font-semibold">{activeProject.name}</h3>
          <div className="mt-8 grid gap-4">
            <div className="rounded-lg border border-lab-border bg-lab-panel p-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-cyan">Problem Solved</p>
              <p className="mt-2 leading-7 text-lab-muted">{activeProject.problem}</p>
            </div>
            <div className="rounded-lg border border-lab-border bg-lab-panel p-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-cyan">Key Capabilities</p>
              <ul className="mt-3 space-y-2">
                {activeProject.highlights.map((point) => (
                  <li key={point} className="flex gap-2 leading-7 text-lab-muted">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-lab-cyan" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            {[
              ["Dataset", activeProject.dataset],
              ["Tech Stack", activeProject.stack],
              ["Accuracy / Metrics", activeProject.metric],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-lab-border bg-lab-panel p-4">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-cyan">{label}</p>
                <p className="mt-2 leading-7 text-lab-muted">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {activeProject.deployUrl ? (
              <Button variant="secondary" asChild>
                <a href={activeProject.deployUrl} target="_blank" rel="noreferrer" aria-label={`${activeProject.name} deployment link`}>
                  Deployment <ArrowUpRight size={17} />
                </a>
              </Button>
            ) : null}
            {activeProject.githubUrl ? (
              <Button variant="ghost" asChild>
                <a href={activeProject.githubUrl} target="_blank" rel="noreferrer" aria-label={`${activeProject.name} GitHub link`}>
                  GitHub <Github size={17} />
                </a>
              </Button>
            ) : null}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function ExperienceTimeline() {
  return (
    <Section id="experience" eyebrow="Research Timeline" title="Milestones that tell the engineering story.">
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-lab-cyan via-lab-violet to-lab-mint sm:left-1/2" />
        {milestones.map(([title, copy], index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`relative mb-6 pl-12 sm:w-1/2 sm:pl-0 ${index % 2 ? "sm:ml-auto sm:pl-10" : "sm:pr-10"}`}
          >
            <span className="absolute left-1 top-5 size-7 rounded-full border border-lab-cyan bg-lab-void shadow-glow sm:left-auto sm:right-[-14px]" />
            <div className="rounded-lg border border-lab-border bg-lab-panel p-5">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-lab-muted">{copy}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function KnowledgeVault() {
  const [preview, setPreview] = useState(certificates[0]);

  return (
    <Section id="certifications" eyebrow="Knowledge Vault" title="Certificates organized as holographic folders.">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {certificates.map((certificate) => (
            <motion.button
              key={certificate}
              type="button"
              whileHover={{ y: -7 }}
              onClick={() => setPreview(certificate)}
              className="group rounded-lg border border-lab-border bg-lab-panel p-5 text-left transition hover:border-lab-mint/50"
            >
              <Database className="mb-10 text-lab-mint transition group-hover:-rotate-3" size={34} />
              <h3 className="text-lg font-semibold">{certificate}</h3>
              <p className="mt-3 text-sm leading-6 text-lab-muted">Click to preview certificate metadata.</p>
            </motion.button>
          ))}
        </div>
        <div className="glass-panel h-fit rounded-lg p-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-cyan">Certificate Preview</p>
          <h3 className="mt-4 text-2xl font-semibold">{preview}</h3>
          <div className="mt-6 aspect-[4/3] rounded-lg border border-dashed border-lab-cyan/35 bg-lab-cyan/[0.04] p-5">
            <Trophy className="mb-5 text-lab-cyan" size={34} />
            <p className="leading-7 text-lab-muted">
              Add the certificate PDF or image URL here to turn this preview into a live document viewer.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ContactTerminal() {
  const typed = useMemo(() => "> send_message()", []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to send message.");
      }

      setStatus("success");
      setFeedback("Message transmitted successfully. I will get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Failed to send message.");
    }
  }

  return (
    <Section id="contact" eyebrow="Communication Terminal" title="Open a direct line for AI product opportunities.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel rounded-lg p-6">
          <div className="mb-6 flex items-center gap-3 border-b border-lab-border pb-4">
            <Terminal className="text-lab-cyan" size={22} />
            <span className="font-mono text-sm text-lab-muted terminal-caret">{typed}</span>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm text-lab-muted">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="h-12 w-full rounded-md border border-lab-border bg-lab-surface px-4 text-lab-ink outline-none transition placeholder:text-lab-muted/60 focus:border-lab-cyan"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-lab-muted">Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="h-12 w-full rounded-md border border-lab-border bg-lab-surface px-4 text-lab-ink outline-none transition placeholder:text-lab-muted/60 focus:border-lab-cyan"
                placeholder="you@company.com"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-lab-muted">Message</span>
              <textarea
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                className="w-full resize-none rounded-md border border-lab-border bg-lab-surface p-4 text-lab-ink outline-none transition placeholder:text-lab-muted/60 focus:border-lab-cyan"
                placeholder="Let's build intelligent systems together."
              />
            </label>
            {feedback ? (
              <p className={`text-sm ${status === "success" ? "text-lab-mint" : "text-red-500"}`}>{feedback}</p>
            ) : null}
            <Button type="submit" className="w-full" disabled={status === "sending"}>
              {status === "sending" ? "Transmitting..." : "Transmit Message"} <Send size={17} />
            </Button>
          </form>
        </div>
        <div className="grid content-between gap-4 rounded-lg border border-lab-border bg-lab-panel p-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-lab-mint">Recruiter Signal</p>
            <h3 className="mt-4 text-3xl font-semibold">Built to show AI product judgment.</h3>
            <p className="mt-5 leading-8 text-lab-muted">
              This portfolio frames ML work as deployed systems: model quality, tooling, automation,
              user experience, and operational clarity in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" asChild>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn <Linkedin size={17} />
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a href="https://github.com/dreammast" target="_blank" rel="noreferrer">
                GitHub <Github size={17} />
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a href="mailto:dreammasterorigin@gmail.com">
                Email <Mail size={17} />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function PortfolioClient() {
  const [bootComplete, setBootComplete] = useState(false);
  const [neuralReady, setNeuralReady] = useState(false);

  return (
    <>
      <BootSequence neuralReady={neuralReady} onComplete={() => setBootComplete(true)} />
      <NeuralBackdrop />
      <Nav />
      <main>
        <Hero bootComplete={bootComplete} onNeuralReady={() => setNeuralReady(true)} />
        <AboutCore />
        <SkillDashboard />
        <ProjectLab />
        <ExperienceTimeline />
        <KnowledgeVault />
        <ContactTerminal />
      </main>
      <footer className="border-t border-lab-border px-5 py-8 text-center font-mono text-xs uppercase tracking-[0.22em] text-lab-muted">
        Dushyanth N · AI Research Laboratory Portfolio
      </footer>
    </>
  );
}
