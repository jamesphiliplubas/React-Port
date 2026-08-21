export default function About() {
  const skills = ["React", "Tailwind CSS", "JavaScript", "PHP", "Laravel", "Git", "MySQL"];

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 pt-25 pb-20">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold tracking-wider uppercase mb-2">
          Get To Know Me
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          About Me
        </h2>
        <div className="w-12 h-1 bg-indigo-500 rounded-full mt-4"></div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Card: Main Bio (Takes up 2 columns) */}
        <div className="lg:col-span-2 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Passionate IT Student & Web Developer
            </h3>
            <p className="text-zinc-400 leading-relaxed text-base mb-4">
              I am currently a 3rd-year Information Technology student (BSIT-3C) focused on building clean, responsive, and functional web applications. 
            </p>
            <p className="text-zinc-400 leading-relaxed text-base">
              My main interest lies in modern frontend development using React and Tailwind CSS, as well as back-end development with PHP and Laravel to create complete, end-to-end digital solutions.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-800/80 flex items-center gap-6">
            <div>
              <span className="block text-2xl font-bold text-white">3rd Year</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider">BSIT Student</span>
            </div>
            <div className="h-8 w-[1px] bg-zinc-800"></div>
            <div>
              <span className="block text-2xl font-bold text-indigo-400">Web Dev</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider">Primary Focus</span>
            </div>
          </div>
        </div>

        {/* Right Card: Tech Stack & Tools (Takes up 1 column) */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Tech Stack
            </h3>
            <p className="text-zinc-400 text-sm mb-6">
              Technologies and tools I work with regularly:
            </p>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold px-3 py-1.5 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-800/80">
            <p className="text-xs text-zinc-500">
              💡 Always open to learning new frameworks and tools.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}