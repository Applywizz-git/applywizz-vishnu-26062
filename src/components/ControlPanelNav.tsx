import { useState, useEffect } from "react";
import {
  HiOutlineSquares2X2 as HiOutlineViewGrid,
  HiOutlineCpuChip,
  HiOutlineBolt,
  HiOutlineWrenchScrewdriver,
  HiOutlineSignal,
  HiOutlineAcademicCap,
  HiOutlineCheckBadge,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const items = [
  { id: "overview", label: "Home", code: "HM-01", Icon: HiOutlineViewGrid },
  { id: "systems", label: "Expertise", code: "EX-02", Icon: HiOutlineCpuChip },
  { id: "experience", label: "Experience", code: "XP-03", Icon: HiOutlineSignal },
  { id: "projects", label: "Projects", code: "PJ-04", Icon: HiOutlineBolt },
  { id: "skills", label: "Skills", code: "SK-05", Icon: HiOutlineWrenchScrewdriver },
  { id: "education", label: "Education", code: "ED-06", Icon: HiOutlineAcademicCap },
  { id: "certifications", label: "Certifications", code: "CR-07", Icon: HiOutlineCheckBadge },
  { id: "contact", label: "Contact", code: "CT-08", Icon: HiOutlineEnvelope },
];

export const ControlPanelNav = () => {
  const [active, setActive] = useState("overview");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 120 && r.bottom >= 120) {
          setActive(it.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
        className="lg:hidden fixed top-4 right-4 z-50 panel bolts p-2 text-primary hover:border-primary transition-all"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside
        className={`fixed top-0 left-0 h-screen z-40 w-64 panel bolts border-r border-border
                    transition-transform duration-300 perspective-1000
                    ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Brand panel */}
          <div className="border border-border rounded-sm p-3 mb-4 bg-steel/40 card-3d">
            <div className="flex items-center gap-2 mb-1">
              <span className="status-dot bg-primary text-primary animate-pulse-glow" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">Portfolio</span>
            </div>
            <div className="font-display text-sm text-primary leading-tight">VISHNU K.</div>
            <div className="font-mono text-[10px] text-metal-dim mt-0.5">Network Infrastructure Eng.</div>
          </div>

          {/* Nav items */}
          <nav className="space-y-1 flex-1 overflow-y-auto">
            <div className="font-mono text-[10px] text-metal-dim uppercase tracking-widest px-2 mb-2">// NAVIGATION</div>
            {items.map(({ id, label, code, Icon }) => {
              const isActive = active === id;
              return (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className={`w-full group flex items-center gap-3 px-3 py-2 rounded-sm border text-left transition-all hover:-translate-y-0.5 hover:shadow-lg
                    ${isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-transparent text-foreground/70 hover:border-border hover:bg-steel/40 hover:text-foreground"}`}
                >
                  <Icon className="shrink-0" size={16} />
                  <div className="flex-1 min-w-0">
                    <div className="font-heading text-sm uppercase tracking-wider truncate">{label}</div>
                    <div className="font-mono text-[10px] text-metal-dim">{code}</div>
                  </div>
                  <span
                    className={`status-dot ${isActive ? "bg-primary text-primary animate-blink" : "bg-metal-dim text-metal-dim"}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <div className="mt-3 border-t border-border pt-3">
            <ThemeToggle />
          </div>
        </div>
      </aside>
    </>
  );
};
