import profilePic from "../assets/philip.png";

export default function Hero() {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center max-w-6xl mx-auto px-6 pt-24 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* LEFT COLUMN: Text Alignment */}
        <div className="flex flex-col items-start text-left">
          <span className="text-zinc-400 text-sm font-semibold tracking-wider uppercase mb-2">
            Hello, I am <span className="text-indigo-400">James Philip L. Lubas</span>
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Full-Stack Web <br />
            <span className="text-indigo-500">Developer</span>
          </h1>

          <p className="mt-4 text-zinc-400 text-base leading-relaxed max-w-lg">
            I build responsive, high-performance web applications using React, 
            Tailwind CSS, PHP, and Laravel.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="#projects"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-medium px-6 py-3 rounded-xl transition-colors"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-12 flex gap-10 border-t border-zinc-800/80 pt-6 w-full">
            <div>
              <p className="text-2xl font-bold text-white">BSIT-3C</p>
              <p className="text-xs text-zinc-400 uppercase tracking-wider">Current Year</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">5+</p>
              <p className="text-xs text-zinc-400 uppercase tracking-wider">Web Projects</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Profile Photo */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-zinc-900 border-2 border-indigo-500/30 overflow-hidden flex items-center justify-center">
            <img 
              src={profilePic} 
              alt="James Philip L. Lubas" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}