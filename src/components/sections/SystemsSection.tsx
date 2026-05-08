import { HiOutlineBolt, HiOutlineCpuChip, HiOutlineCog6Tooth, HiOutlineWrenchScrewdriver } from "react-icons/hi2";

const modules = [
  {
    code: "EXP-01",
    Icon: HiOutlineBolt,
    title: "Power Distribution",
    desc: "LV/MV/HV systems, load flow, short-circuit analysis & relay coordination.",
    metrics: [["Impact", "Reduced Faults"], ["Result", "15% Energy Savings"]],
  },
  {
    code: "EXP-02",
    Icon: HiOutlineCpuChip,
    title: "Control Systems",
    desc: "Siemens & Allen-Bradley PLC programming, SCADA & HMI development.",
    metrics: [["Impact", "Streamlined Ops"], ["Result", "25% Efficiency Gain"]],
  },
  {
    code: "EXP-03",
    Icon: HiOutlineCog6Tooth,
    title: "Automation & PLC",
    desc: "Ladder logic, motor interlocks, VFDs, IIoT sensor integration.",
    metrics: [["Impact", "Enhanced Response"], ["Result", "Validated Systems"]],
  },
  {
    code: "EXP-04",
    Icon: HiOutlineWrenchScrewdriver,
    title: "Field Engineering",
    desc: "Installation, FAT/SAT, commissioning, fault diagnosis & RCA.",
    metrics: [["Impact", "Faster Deployment"], ["Result", "20% Less Downtime"]],
  },
];

export const SystemsSection = () => (
  <section id="systems" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Expertise</h2>
        <p className="text-metal max-w-2xl">Engineering capabilities and technical specializations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 perspective-1000">
        {modules.map(({ code, Icon, title, desc, metrics }) => (
          <div key={code} className="panel bolts group card-3d hover:border-primary">
            <div className="panel-header">
              <span>{code}</span>
              <span className="flex items-center gap-2 text-primary"><span className="status-dot bg-primary text-primary" />Verified</span>
            </div>
            <div className="p-5 flex gap-4">
              <div className="w-12 h-12 shrink-0 border border-border bg-steel/40 flex items-center justify-center text-primary group-hover:border-primary group-hover:glow-amber transition-all icon-3d">
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-xl uppercase tracking-wider text-foreground">{title}</h3>
                <p className="text-sm text-metal mt-1 leading-relaxed">{desc}</p>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {metrics.map(([k, v]) => (
                    <div key={k} className="flex justify-between border border-border bg-steel/30 px-2 py-1 font-mono text-[11px]">
                      <span className="text-metal-dim uppercase">{k}</span>
                      <span className="text-primary">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
