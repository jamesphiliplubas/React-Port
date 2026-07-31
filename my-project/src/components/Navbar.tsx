export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 px-8 bg-zinc-900 text-white border-b border-zinc-800">
      <h1 className="text-xl font-bold tracking-wide text-indigo-400">MyPortfolio</h1>
      <div className="flex gap-6 text-sm font-medium">
        {/* BINAGO: #hero -> #about */}
        <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
        <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
        <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
      </div>
    </nav>
  );
}