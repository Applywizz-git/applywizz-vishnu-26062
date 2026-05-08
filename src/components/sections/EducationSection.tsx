import { HiOutlineAcademicCap } from "react-icons/hi2";

export const EducationSection = () => (
  <section id="education" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Education</h2>
        <p className="text-metal">Academic background and qualifications.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 perspective-1000">
        <div className="panel bolts p-5 card-3d hover:border-primary">
          <div className="flex items-start gap-3">
            <HiOutlineAcademicCap className="text-primary shrink-0 mt-0.5 icon-3d" size={26} />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">Master's Degree</div>
              <div className="font-heading text-lg uppercase tracking-wider text-foreground">Master of Science in Information Systems</div>
              <div className="font-mono text-xs text-metal mt-1">Saint Louis University | USA</div>
            </div>
          </div>
        </div>
        <div className="panel bolts p-5 card-3d hover:border-primary">
          <div className="flex items-start gap-3">
            <HiOutlineAcademicCap className="text-primary shrink-0 mt-0.5 icon-3d" size={26} />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">Bachelor's Degree</div>
              <div className="font-heading text-lg uppercase tracking-wider text-foreground">Bachelor of Technology in Electronics and Communication Engineering</div>
              <div className="font-mono text-xs text-metal mt-1">SASTRA University | India</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
