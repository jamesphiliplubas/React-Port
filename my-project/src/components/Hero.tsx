export default function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center justify-center text-center py-24 px-4 bg-zinc-950 text-white">
      <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
        Hi, I'm <span className="text-indigo-500">James Philip L. Lubas</span> 👋
      </h2>
      <p className="text-zinc-400 text-lg max-w-xl mb-8">
     Im from BSIT-3C,  Single since birth.
      </p>
      <a 
        href="#projects" 
        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-indigo-500/25"
      >
        View My Work
      </a>
    </section>
  );
}