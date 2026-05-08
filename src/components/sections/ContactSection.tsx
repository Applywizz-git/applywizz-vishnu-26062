import { HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin } from "react-icons/hi2";

export const ContactSection = () => {
  return (
    <section id="contact" className="px-4 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="section-heading">Get In Touch</h2>
          <p className="text-metal">Connect through any of the channels below.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 perspective-1000">
          <a href="mailto:vishnuprasadkanithi@gmail.com" className="panel bolts p-4 flex flex-col items-center gap-3 card-3d hover:border-primary group">
            <HiOutlineEnvelope className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal group-hover:text-primary">Email</span>
            <span className="text-[10px] text-metal-dim">vishnuprasadkanithi@gmail.com</span>
          </a>
          <a href="tel:+19382330213" className="panel bolts p-4 flex flex-col items-center gap-3 card-3d hover:border-primary group">
            <HiOutlinePhone className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal group-hover:text-primary">Phone</span>
            <span className="text-[10px] text-metal-dim">+1 (938) 233-0213</span>
          </a>
          <div className="panel bolts p-4 flex flex-col items-center gap-3 card-3d">
            <HiOutlineMapPin className="text-primary icon-3d" size={28} />
            <span className="text-sm text-metal">Location</span>
            <span className="text-[10px] text-metal-dim">Saint Louis, MO</span>
          </div>
        </div>
      </div>
    </section>
  );
};
