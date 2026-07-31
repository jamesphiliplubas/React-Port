const projects = [
  {
    title: 'Tagbaw Water Refilling Station',
    description: 'Click the Link to visit!',
    link: 'https://water-station-d75h-ed1b3g9ng-james-projects-460603b3.vercel.app/',
  },
  {
    title: 'Paypal Log in Clone',
    description: 'Click the Link to visit!',
    link: 'https://paypal-clone-git-main-james-projects-460603b3.vercel.app/',
  },
];

export default function Project() {
  return (
    <section id="projects" className="py-20 px-8 bg-zinc-900 text-white">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-3xl font-bold mb-10 text-center">My Project</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <div key={idx} className="p-6 bg-zinc-800 rounded-xl border border-zinc-700 hover:border-indigo-500 transition-all flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold mb-2 text-indigo-300">{proj.title}</h4>
                <p className="text-zinc-400 text-sm mb-6">{proj.description}</p>
              </div>

              {/* CLICKABLE LINK */}
              <a 
                href={proj.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block text-center px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Visit Link →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}