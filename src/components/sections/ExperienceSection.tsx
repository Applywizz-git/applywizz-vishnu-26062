const experienceData = [
  {
    role: "Network Infrastructure Engineer",
    company: "Bank of America",
    location: "USA",
    period: "Jan 2025 – Present",
    achievements: [
      "Led network change implementation for production systems by validating routing updates, firewall rules, and access controls using Cisco infrastructure, ensuring zero-impact deployments across critical banking applications.",
      "Directed incident response for network outages by coordinating with application, security, and cloud teams, restoring services within SLA timelines and reducing customer-facing disruptions by 27%.",
      "Optimized network performance by analyzing traffic patterns and bandwidth utilization using Splunk and network monitoring tools, improving data transfer efficiency by 23% across high-volume financial systems.",
      "Strengthened network security posture by enforcing ACL policies, VPN (IPSec/SSL) configurations, and segmentation strategies, reducing unauthorized access risks by 30% across enterprise environments.",
      "Ensured high availability by validating failover mechanisms, redundancy configurations, and traffic rerouting across distributed infrastructure, maintaining 99.9% uptime for mission-critical services.",
      "Partnered with DevOps teams to support hybrid cloud connectivity using AWS Direct Connect and VPN integrations, enabling low-latency communication between on-premise systems and cloud platforms.",
      "Improved infrastructure reliability by implementing structured change management and configuration validation processes, reducing deployment-related incidents and enhancing operational stability.",
      "Collaborated with cybersecurity and compliance teams to support audit readiness by validating network configurations and access policies, ensuring adherence to enterprise security standards."
    ]
  },
  {
    role: "Infrastructure Support Engineer",
    company: "Mphasis",
    location: "India",
    period: "Jun 2022 - Nov 2023",
    achievements: [
      "Configured TCP/IP, DNS, DHCP, and subnetting rules across enterprise environments to resolve connectivity issues, reducing recurring access failures by 30% and improving system availability.",
      "Built AWS VPC environments using Subnets, Route Tables, NAT Gateway, and Security Groups to support secure cloud deployments, improving application uptime by 25% across hosted workloads.",
      "Deployed endpoint configurations and application updates using Microsoft Intune and SCCM, reducing manual provisioning effort by 32% and ensuring consistent device management.",
      "Diagnosed network issues by performing packet analysis using Wireshark and reviewing system logs, cutting incident resolution time by 22% through faster root cause identification.",
      "Monitored system and network performance using AWS CloudWatch and logging tools, enabling early anomaly detection and maintaining stable operations during peak usage periods.",
      "Assisted in validating firewall rules and ACL configurations with security teams to ensure secure communication across network environments.",
      "Supported LAN/WAN connectivity by verifying VLAN segmentation and routing paths, reducing connectivity issues by 18% across enterprise systems.",
      "Improved network traffic flow by validating subnet configurations and routing paths, achieving a 20% reduction in latency and enhancing application performance."
    ]
  }
];

export const ExperienceSection = () => (
  <section id="experience" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Experience</h2>
        <p className="text-metal">Professional career and work history.</p>
      </div>

      <div className="space-y-6">
        {experienceData.map((job, idx) => (
          <div key={idx} className="panel bolts card-3d perspective-1000">
            <div className="panel-header">
              <span>{job.role}</span>
              <span className="flex items-center gap-2"><span className="status-dot bg-primary text-primary" /><span className="text-primary">{job.company}</span></span>
            </div>
            <div className="p-5">
              <div className="text-sm text-metal mb-4">{job.location} · {job.period}</div>
              <div className="space-y-3">
                {job.achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0 hover:bg-steel/20 transition-colors px-2 -mx-2 rounded">
                    <span className="text-primary mt-0.5">▸</span>
                    <span className="text-foreground/90 leading-relaxed text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
