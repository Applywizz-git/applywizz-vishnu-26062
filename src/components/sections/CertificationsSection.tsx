import { HiOutlineCheckBadge } from "react-icons/hi2";

const certs = [
  "Google IT Support Professional Certificate - Coursera",
  "AWS Networking Fundamentals - Coursera",
  "Network Monitoring and Troubleshooting - LinkedIn Learning",
  "Microsoft Intune and Endpoint Management - LinkedIn Learning",
  "Windows Server Administration Fundamentals - LinkedIn Learning",
  "Introduction to Network Automation with Python - Coursera",
];

export const CertificationsSection = () => (
  <section id="certifications" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Certifications</h2>
        <p className="text-metal">Professional credentials and continuous learning achievements.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 perspective-1000">
        {certs.map((c, i) => (
          <div key={c} className="panel bolts p-4 flex items-start gap-3 card-3d hover:border-primary group">
            <div className="w-10 h-10 shrink-0 rounded-sm border border-primary/60 bg-steel/40 flex items-center justify-center text-primary font-display text-xs group-hover:glow-amber transition-all">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-primary mb-1">
                <HiOutlineCheckBadge size={12} /> Verified
              </div>
              <div className="text-sm text-foreground/90 leading-snug">{c}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
