export const SystemFooter = () => (
  <footer className="px-4 lg:px-8 py-6 border-t border-border bg-panel/60 mt-8">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div className="flex items-center gap-3 font-mono text-[11px]">
        <span className="status-dot bg-primary text-primary animate-pulse-glow" />
        <span className="text-primary uppercase tracking-widest">Portfolio Online</span>
        <span className="text-metal-dim hidden md:inline">| Built with React & Tailwind</span>
      </div>
      <div className="font-mono text-[11px] text-metal-dim">
        © {new Date().getFullYear()} Vishnu Vara Prasad Kanithi · Network Infrastructure Engineer
      </div>
    </div>
  </footer>
);
