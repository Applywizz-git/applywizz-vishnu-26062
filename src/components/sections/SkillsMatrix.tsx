import { HiOutlineBolt, HiOutlineCpuChip, HiOutlineCog6Tooth, HiOutlineWrenchScrewdriver, HiOutlineCommandLine, HiOutlineAdjustmentsHorizontal, HiOutlineShieldCheck, HiOutlineDocumentText } from "react-icons/hi2";

const matrix = [
  {
    group: "Core Networking & Protocols",
    Icon: HiOutlineBolt,
    items: [
      "TCP/IP", "Subnetting", "VLANs", "Routing & Switching",
      "DNS", "DHCP", "NAT", "VPN (IPSec, SSL)",
      "HTTP/HTTPS", "Network Segmentation"
    ],
  },
  {
    group: "Enterprise Network Infrastructure",
    Icon: HiOutlineShieldCheck,
    items: [
      "Cisco Networking Fundamentals", "Router & Switch Configuration",
      "LAN/WAN Support", "Wireless Networking (WLAN)",
      "Network Access Control (NAC)", "Network Security Fundamentals",
      "Basic Firewall Configuration", "Access Control Lists (ACLs)"
    ],
  },
  {
    group: "Cloud & Hybrid Networking",
    Icon: HiOutlineAdjustmentsHorizontal,
    items: [
      "AWS VPC", "Subnets", "Route Tables", "Internet Gateway",
      "NAT Gateway", "Security Groups", "Hybrid Connectivity",
      "Cloud Network Architecture", "CloudWatch Monitoring"
    ],
  },
  {
    group: "Network Monitoring & Observability",
    Icon: HiOutlineCog6Tooth,
    items: [
      "Wireshark (Packet Analysis)", "Network Monitoring Tools",
      "Log Analysis", "Network Performance Monitoring",
      "Traffic Analysis", "Incident Management", "Root Cause Analysis"
    ],
  },
  {
    group: "Systems & Endpoint Integration",
    Icon: HiOutlineCpuChip,
    items: [
      "Windows Server", "Active Directory", "Group Policy (GPO)",
      "Microsoft Intune", "SCCM (MECM)", "Endpoint Configuration Manager",
      "OS Deployment (OSD)", "Patch Management", "Device Management"
    ],
  },
  {
    group: "Network Automation & Scripting",
    Icon: HiOutlineCommandLine,
    items: [
      "PowerShell", "Python (Network Automation Basics)",
      "REST APIs", "Configuration Automation", "Git"
    ],
  },
  {
    group: "Infrastructure & Operations",
    Icon: HiOutlineWrenchScrewdriver,
    items: [
      "System Administration", "Infrastructure Support",
      "IT Operations", "Change Management", "Troubleshooting Methodologies"
    ],
  }
];

export const SkillsMatrix = () => (
  <section id="skills" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Technical Skills</h2>
        <p className="text-metal">Engineering domains, tools, and professional standards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 perspective-1000">
        {matrix.map((m) => (
          <div key={m.group} className="panel bolts card-3d hover:border-primary">
            <div className="panel-header">
              <span className="flex items-center gap-2">
                <m.Icon size={16} className="text-primary" />
                {m.group}
              </span>
              <span className="text-primary">●</span>
            </div>
            <div className="p-3 flex flex-wrap gap-1.5">
              {m.items.map((s) => (
                <div
                  key={s}
                  className="group relative border border-border bg-steel/30 px-2.5 py-1.5 font-mono text-[11px] text-foreground/85 uppercase tracking-wider
                             hover:border-primary hover:text-primary hover:bg-primary/10 transition-all cursor-default hover:-translate-y-0.5"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
