export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 pt-20 pb-24">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <span className="text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-2">
          Let's Work Together
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          Get In Touch
        </h2>
        <div className="w-12 h-1 bg-indigo-500 rounded-full mt-3"></div>
      </div>

      {/* 2-Column Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        
        {/* LEFT COLUMN: Direct Contact Info (2 Columns wide) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-2">Contact Information</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Feel free to reach out if you want to collaborate, have questions, or just want to connect!
            </p>

            {/* Email Card */}
            <div className="flex items-center gap-4 p-3 bg-zinc-800/40 border border-zinc-800 rounded-xl mb-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
                ✉
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase font-semibold">Email</p>
                <p className="text-sm font-medium text-white">jamesphiliplubas123@gmail.com</p>
              </div>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-4 p-3 bg-zinc-800/40 border border-zinc-800 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
                📍
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase font-semibold">Location</p>
                <p className="text-sm font-medium text-white">Philippines</p>
              </div>
            </div>
          </div>

          {/* Social Links Card */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
            <p className="text-xs text-zinc-500 uppercase font-semibold mb-3">Find Me On</p>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex-1 bg-zinc-800 hover:bg-indigo-600/20 hover:border-indigo-500/50 border border-zinc-700/60 text-zinc-300 hover:text-white py-2.5 rounded-xl text-xs font-semibold text-center transition-all"
              >
                GitHub
              </a>
              <a
                href="#"
                className="flex-1 bg-zinc-800 hover:bg-indigo-600/20 hover:border-indigo-500/50 border border-zinc-700/60 text-zinc-300 hover:text-white py-2.5 rounded-xl text-xs font-semibold text-center transition-all"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Form Card (3 Columns wide) */}
        <div className="lg:col-span-3 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          <form className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Username"
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="youremail@example.com"
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase mb-2">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Write your message here..."
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="button"
              className="mt-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}