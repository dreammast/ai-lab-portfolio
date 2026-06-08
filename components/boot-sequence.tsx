"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const bootModules = [
  { id: "core", label: "CORE_KERNEL", detail: "Quantum matrix online" },
  { id: "neural", label: "NEURAL_MESH", detail: "Synaptic pathways mapped" },
  { id: "models", label: "MODEL_WEIGHTS", detail: "Transformer layers loaded" },
  { id: "inference", label: "INFERENCE_ENGINE", detail: "CUDA tensors initialized" },
  { id: "database", label: "PROJECT_DATABASE", detail: "6 lab modules indexed" },
  { id: "interface", label: "INTERFACE_SYNC", detail: "HUD pipeline active" },
] as const;

const bootLog = [
  "Good evening. Initializing AI Research Laboratory.",
  "Establishing secure neural uplink...",
  "Mounting inference weights into GPU memory...",
  "Calibrating holographic interface layers...",
  "All systems nominal. Welcome back, sir.",
];

type BootSequenceProps = {
  neuralReady?: boolean;
  onComplete?: () => void;
};

function ArcReactor() {
  return (
    <div className="relative grid size-44 place-items-center sm:size-56">
      <div className="jarvis-ring absolute size-full rounded-full border border-lab-cyan/20" />
      <div className="jarvis-ring-reverse absolute size-[88%] rounded-full border border-dashed border-lab-violet/30" />
      <div className="jarvis-ring-slow absolute size-[72%] rounded-full border border-lab-cyan/25" />
      <div className="absolute size-[58%] rounded-full border border-lab-mint/35 jarvis-pulse-ring" />
      <div className="jarvis-radar-sweep absolute size-[78%] rounded-full" />
      <div className="relative z-10 grid size-20 place-items-center rounded-full border border-lab-cyan/35 bg-lab-surface shadow-panel sm:size-24">
        <div className="absolute inset-2 rounded-full bg-lab-cyan/[0.08] jarvis-core-pulse" />
        <div className="relative font-mono text-[10px] uppercase tracking-[0.35em] text-lab-cyan sm:text-xs">
          J.A.R
        </div>
      </div>
      {[0, 45, 90, 135].map((deg) => (
        <span
          key={deg}
          className="absolute h-3 w-px bg-lab-cyan/40"
          style={{ transform: `rotate(${deg}deg) translateY(-72px)` }}
        />
      ))}
    </div>
  );
}

function VoiceWave({ active }: { active: boolean }) {
  const bars = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);

  return (
    <div className="flex h-8 items-end justify-center gap-[3px]">
      {bars.map((bar) => (
        <motion.span
          key={bar}
          className="w-[3px] rounded-full bg-gradient-to-t from-lab-cyan/30 to-lab-mint"
          animate={
            active
              ? {
                  height: [4, 8 + (bar % 5) * 5, 6 + (bar % 3) * 4, 4],
                  opacity: [0.35, 1, 0.7, 0.35],
                }
              : { height: 4, opacity: 0.25 }
          }
          transition={{
            duration: 0.9 + (bar % 4) * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: bar * 0.04,
          }}
        />
      ))}
    </div>
  );
}

function TypewriterLine({ text, active }: { text: string; active: boolean }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!active) {
      setDisplayed("");
      return;
    }
    let index = 0;
    setDisplayed("");
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [text, active]);

  return (
    <span>
      {">"} {displayed}
      {active && displayed.length < text.length ? (
        <span className="text-lab-mint">▌</span>
      ) : null}
    </span>
  );
}

function HudCorners() {
  const corners = [
    "left-6 top-6 border-l border-t",
    "right-6 top-6 border-r border-t",
    "bottom-6 left-6 border-b border-l",
    "bottom-6 right-6 border-b border-r",
  ];

  return (
    <>
      {corners.map((position) => (
        <div
          key={position}
          className={`pointer-events-none absolute ${position} size-10 border-lab-cyan/35 sm:size-14`}
        />
      ))}
    </>
  );
}

export function BootSequence({ neuralReady = false, onComplete }: BootSequenceProps) {
  const [visible, setVisible] = useState(true);
  const [activeModule, setActiveModule] = useState(0);
  const [activeLog, setActiveLog] = useState(0);
  const [progress, setProgress] = useState(0);
  const [modelProgress, setModelProgress] = useState(0);
  const [canDismiss, setCanDismiss] = useState(false);

  useEffect(() => {
    const moduleTimer = window.setInterval(() => {
      setActiveModule((current) => Math.min(current + 1, bootModules.length - 1));
      setActiveLog((current) => Math.min(current + 1, bootLog.length - 1));
    }, 680);

    return () => window.clearInterval(moduleTimer);
  }, []);

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setProgress((current) => {
        const cap = neuralReady ? 100 : 88;
        if (current >= cap) return current;
        const step = neuralReady ? 2.4 : 1.1;
        return Math.min(current + step, cap);
      });
      setModelProgress((current) => {
        if (activeModule < 2) return current;
        const cap = neuralReady ? 100 : 94;
        if (current >= cap) return current;
        return Math.min(current + (neuralReady ? 3.2 : 1.6), cap);
      });
    }, 48);

    return () => window.clearInterval(progressTimer);
  }, [neuralReady, activeModule]);

  useEffect(() => {
    const minBoot = window.setTimeout(() => setCanDismiss(true), 3800);
    return () => window.clearTimeout(minBoot);
  }, []);

  useEffect(() => {
    if (!canDismiss || !neuralReady || progress < 99) return;

    const exitTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 520);

    return () => window.clearTimeout(exitTimer);
  }, [canDismiss, neuralReady, progress, onComplete]);

  const currentModule = bootModules[activeModule];

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden bg-lab-surface"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 lab-grid opacity-40" />
          <div className="jarvis-hex-grid absolute inset-0 opacity-30" />
          <div className="jarvis-scanline absolute inset-0" />
          <HudCorners />

          <div className="relative flex h-full flex-col items-center justify-center px-5 py-10 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 text-center"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-lab-cyan/80 sm:text-xs">
                Just A Rather Very Intelligent System
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[0.18em] text-lab-ink sm:text-4xl">
                J.A.R.V.I.S
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.28em] text-lab-muted">
                AI Research Lab · Boot Sequence
              </p>
            </motion.div>

            <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="glass-panel hidden rounded-lg p-5 lg:block"
              >
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-lab-cyan">
                  System Log
                </p>
                <div className="space-y-3 font-mono text-xs text-lab-muted">
                  {bootLog.map((line, index) => (
                    <motion.div
                      key={line}
                      animate={{ opacity: index <= activeLog ? 1 : 0.18 }}
                      className={index === activeLog ? "text-lab-ink" : ""}
                    >
                      <TypewriterLine text={line} active={index === activeLog} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="flex flex-col items-center"
              >
                <ArcReactor />
                <div className="mt-6 w-48">
                  <VoiceWave active={progress > 8} />
                </div>
                <p className="mt-4 font-mono text-3xl tabular-nums text-lab-ink">
                  {Math.round(progress)}
                  <span className="text-lg text-lab-cyan">%</span>
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-panel rounded-lg p-5"
              >
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-lab-cyan">
                  Module Status
                </p>
                <div className="space-y-2">
                  {bootModules.map((module, index) => {
                    const isActive = index === activeModule;
                    const isDone = index < activeModule;
                    const isModels = module.id === "models";

                    return (
                      <motion.div
                        key={module.id}
                        animate={{
                          opacity: index <= activeModule ? 1 : 0.22,
                          x: isActive ? 4 : 0,
                        }}
                        className={`rounded-md border px-3 py-2 transition ${
                          isActive
                            ? "border-lab-cyan/40 bg-lab-cyan/[0.06] shadow-soft"
                            : isDone
                              ? "border-lab-mint/30 bg-lab-mint/[0.05]"
                              : "border-lab-border bg-lab-panel"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-lab-ink">
                            {module.label}
                          </span>
                          <span
                            className={`size-2 rounded-full ${
                              isDone
                                ? "bg-lab-mint shadow-[0_0_10px_rgba(5,150,105,0.5)]"
                                : isActive
                                  ? "bg-lab-cyan jarvis-status-pulse"
                                  : "bg-lab-border"
                            }`}
                          />
                        </div>
                        <p className="mt-1 font-mono text-[10px] text-lab-muted">{module.detail}</p>
                        {isModels && isActive ? (
                          <div className="mt-2">
                            <div className="h-1 overflow-hidden rounded-full bg-lab-border">
                              <motion.div
                                className="h-full bg-gradient-to-r from-lab-violet to-lab-cyan"
                                animate={{ width: `${modelProgress}%` }}
                                transition={{ duration: 0.2 }}
                              />
                            </div>
                            <p className="mt-1 font-mono text-[9px] text-lab-cyan">
                              weights {Math.round(modelProgress)}% · 847/1024 tensors
                            </p>
                          </div>
                        ) : null}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 w-full max-w-3xl"
            >
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-lab-muted">
                <span>{currentModule.label}</span>
                <span className={neuralReady ? "text-lab-mint" : "text-lab-cyan"}>
                  {neuralReady ? "NEURAL CORE ONLINE" : "SYNCING NEURAL CORE"}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-lab-border">
                <motion.div
                  className="h-full bg-gradient-to-r from-lab-cyan via-lab-violet to-lab-mint jarvis-progress-glow"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
