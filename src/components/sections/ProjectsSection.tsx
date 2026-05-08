import { motion } from "framer-motion";
import imgEndpoint from "@/assets/project-endpoint.jpg";
import imgCloud from "@/assets/project-cloud-v2.jpg";

const projects = [
  {
    code: "PRJ-01",
    image: imgEndpoint,
    title: "Enterprise Endpoint Management & Patch Automation System",
    tags: ["Microsoft Intune", "SCCM", "PowerShell", "Active Directory", "GPO"],
    bullets: [
      "Built an endpoint management workflow using Microsoft Intune and SCCM (MECM) to handle patch management, compliance enforcement, and application deployment across 300+ Windows endpoints, improving update compliance by 35% and maintaining consistent network connectivity.",
      "Automated patching and software distribution using PowerShell scripting, reducing manual effort by 40% while improving deployment speed and maintaining stable update delivery.",
      "Enforced security and configuration policies using Active Directory and Group Policy (GPO), strengthening endpoint security posture and ensuring consistent policy application."
    ],
  },
  {
    code: "PRJ-02",
    image: imgCloud,
    title: "Cloud-Based Infrastructure & Network Monitoring Tool",
    tags: ["AWS EC2", "AWS VPC", "CloudWatch", "SQL"],
    bullets: [
      "Developed a monitoring solution using AWS EC2, VPC, Subnets, and CloudWatch to perform network performance monitoring, traffic analysis, and latency tracking, reducing incident response time by 25%.",
      "Designed structured logging with SQL to analyze traffic patterns and system behavior across cloud environments, enabling faster identification of network bottlenecks.",
      "Configured CloudWatch alerts and thresholds to detect abnormal traffic spikes and connectivity failures, improving network performance monitoring."
    ],
  }
];

export const ProjectsSection = () => (
  <section id="projects" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Projects</h2>
        <p className="text-metal">Engineered systems and technical implementations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 perspective-1000">
        {projects.map((p, i) => (
          <motion.div
            key={p.code}
            initial={{ opacity: 0, y: 20, rotateY: -5 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -10, rotateX: 5, rotateY: -3, scale: 1.02 }}
            className="panel bolts group card-3d hover:border-primary flex flex-col overflow-hidden"
          >
            <div className="panel-header">
              <span>{p.code}</span>
              <span className="text-primary flex items-center gap-1.5">
                <span className="status-dot bg-primary text-primary" />
                Project
              </span>
            </div>

            {/* project image */}
            <div className="relative h-44 border-b border-border overflow-hidden bg-steel/40">
              <img
                src={p.image}
                alt={p.title}
                width={1024}
                height={640}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent pointer-events-none" />
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-heading text-lg uppercase tracking-wider text-foreground">{p.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-metal flex-1">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-border">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-primary/40 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
