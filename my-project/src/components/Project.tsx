export default function Project() {
  const projectList = [
    {
      id: 1,
      title: "NEXUSFLOW",
      description: "All-In-One Car Care & Commerce Platform built for modern vehicle maintenance.",
      image: "https://via.placeholder.com/400x200/18181b/indigo500?text=NEXUSFLOW",
      tech: ["React", "Tailwind", "Laravel", "PHP"],
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Sleek, responsive personal portfolio showcasing developer projects and skills.",
      image: "https://via.placeholder.com/400x200/18181b/indigo500?text=Portfolio",
      tech: ["React", "Tailwind", "JS"],
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 1,
      title: "NEXUSFLOW",
      description: "All-In-One Car Care & Commerce Platform built for modern vehicle maintenance.",
      image: "https://via.placeholder.com/400x200/18181b/indigo500?text=NEXUSFLOW",
      tech: ["React", "Tailwind", "Laravel", "PHP"],
      demoUrl: "#",
      githubUrl: "#",
    },
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 pt-32 pb-20">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-8">
        <span className="text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-1">
          Featured Work
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          My Projects
        </h2>
        <div className="w-10 h-1 bg-indigo-500 rounded-full mt-2"></div>
      </div>

      {/* Compact Grid (3 Columns on medium+ screens) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projectList.map((project) => (
          <div
            key={project.id}
            className="bg-zinc-900/60 border border-zinc-800 hover:border-indigo-500/50 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
          >
            <div>
              {/* Compact Image Container (Height reduced to h-32) */}
              <div className="w-full h-32 bg-zinc-800 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Compact Details Padding */}
              <div className="p-4">
                <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-zinc-400 text-xs leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                {/* Smaller Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tech.map((techItem, index) => (
                    <span
                      key={index}
                      className="bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-[10px] font-medium px-2 py-0.5 rounded-md"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Compact Card Footer */}
            <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-zinc-800/50 mt-2">
              <a
                href={project.demoUrl}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Live Demo &rarr;
              </a>
              <a
                href={project.githubUrl}
                className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}