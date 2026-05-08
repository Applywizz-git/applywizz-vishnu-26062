import { motion } from "framer-motion";
import { HiOutlineBolt, HiOutlineArrowDownTray } from "react-icons/hi2";
import { Mail } from "lucide-react";


const scrollTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export const HeroDashboard = () => (
  <section id="overview" className="min-h-screen px-4 lg:px-8 py-8 flex items-center">
    <div className="w-full max-w-6xl mx-auto">
      {/* Centered hero panel */}
      <div className="panel bolts scanline p-6 md:p-12 lg:p-16 flex flex-col items-center justify-center text-center min-h-[520px] relative card-3d perspective-1000">
        <div className="absolute inset-4 border border-primary/20 pointer-events-none" />

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary"
          style={{ textShadow: "0 0 24px hsl(var(--primary) / 0.5)" }}
        >
          VISHNU VARA<br />PRASAD KANITHI
        </motion.h1>

        <div
          className="mt-4 h-px w-40 bg-primary/60"
          style={{ boxShadow: "0 0 8px hsl(var(--primary))" }}
        />

        <div className="mt-4 font-heading text-lg md:text-2xl tracking-[0.3em] uppercase text-foreground">
          Network Infrastructure Engineer
        </div>

        <p className="mt-5 max-w-xl text-sm md:text-base text-metal leading-relaxed">
          Network Infrastructure Engineer with 2+ years of experience supporting enterprise network operations across U.S. banking and global IT environments, specializing in routing and switching, network security, and AWS-based hybrid connectivity. Hands-on expertise in TCP/IP, DNS, DHCP, VLANs, ACLs, and VPN technologies.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <a
            href="#projects"
            onClick={scrollTo("projects")}
            className="btn-industrial btn-industrial-amber btn-3d"
          >
            <HiOutlineBolt size={16} />
            View Projects
          </a>
          <a
            href="/resume.pdf"
            download="Vishnu-Kanithi-Resume.pdf"
            className="btn-industrial btn-3d"
          >
            <HiOutlineArrowDownTray size={16} />
            Download Resume
          </a>
        </div>

        {/* Quick links */}
        <div className="mt-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest">

          <a
            href="mailto:vishnuprasadkanithi@gmail.com"
            className="flex items-center gap-1.5 text-metal hover:text-primary transition-colors"
          >
            <Mail size={14} />
            Email
          </a>
        </div>

      </div>
    </div>
  </section>
);
