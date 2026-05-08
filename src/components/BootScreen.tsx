import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const lines = [
  { label: "Initializing Power Systems", code: "PWR-01" },
  { label: "Checking Grid Stability", code: "GRD-02" },
  { label: "Synchronizing Phase A/B/C", code: "SYN-03" },
  { label: "Activating Control Panel", code: "CTL-04" },
  { label: "Engineer Profile Loaded", code: "USR-05" },
];

export const BootScreen = ({ onDone }: { onDone: () => void }) => {
  const [step, setStep] = useState(0);
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    if (step < lines.length) {
      const t = setTimeout(() => setStep((s) => s + 1), 420);
      return () => clearTimeout(t);
    }
    const r = setTimeout(() => setReveal(true), 350);
    const d = setTimeout(() => onDone(), 2400);
    return () => {
      clearTimeout(r);
      clearTimeout(d);
    };
  }, [step, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-0 grid-bg opacity-40 animate-grid-move" />
      {/* circuit svg */}
      <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 800 600" preserveAspectRatio="none">
        <motion.path
          d="M0,300 L200,300 L220,280 L380,280 L400,300 L800,300"
          className="trace"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <motion.path
          d="M0,150 L150,150 L170,170 L400,170 M400,170 L420,150 L800,150"
          className="trace"
          stroke="hsl(var(--active))"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.2 }}
        />
        <motion.path
          d="M0,450 L300,450 L320,430 L500,430 L520,450 L800,450"
          className="trace"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
        />
      </svg>

      <div className="relative w-[min(600px,90vw)]">
        <AnimatePresence mode="wait">
          {!reveal ? (
            <motion.div
              key="boot"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="panel bolts p-6"
            >
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="status-dot bg-active text-active animate-blink" />
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">SYS-BOOT v3.2.1</span>
                </div>
                <span className="font-mono text-xs text-primary">{new Date().toISOString().slice(11, 19)}</span>
              </div>

              <div className="space-y-2 font-mono text-sm">
                {lines.map((l, i) => (
                  <motion.div
                    key={l.code}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: i < step ? 1 : 0, x: i < step ? 0 : -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-3"
                  >
                    <span className="text-primary">[{l.code}]</span>
                    <span className="text-foreground/80 flex-1">{l.label}...</span>
                    <span className="text-active">OK</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 h-1 bg-steel rounded overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  style={{ boxShadow: "0 0 10px hsl(var(--primary))" }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / lines.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center"
            >
              <div className="text-xs font-mono text-active mb-3 tracking-widest">[ SYSTEM ONLINE ]</div>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-primary"
                style={{ textShadow: "0 0 20px hsl(var(--primary) / 0.7)" }}>
                Vishnu vara prasad
              </h1>
              <div className="mt-2 text-sm font-mono text-metal tracking-widest">Network Infrastructure Engineer</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
