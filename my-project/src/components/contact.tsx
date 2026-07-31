export default function Contact() {
  return (
    <section id="contact" className="py-20 px-8 bg-zinc-950 text-white border-t border-zinc-800">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-4 text-indigo-400">Get In Touch</h3>
        <p className="text-zinc-400 mb-8 max-w-lg mx-auto text-sm">
          Feel free to reach out if you want to collaborate, have questions, or just want to connect!
        </p>

        {/* Simple Contact Form */}
        <form 
          onSubmit={(e) => e.preventDefault()} 
          className="max-w-md mx-auto space-y-4 text-left"
        >
          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1">YOUR NAME</label>
            <input 
              type="text" 
              placeholder="Username"
              className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1">EMAIL ADDRESS </label>
            <input 
              type="email" 
              placeholder="youremail@example.com" 
              className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1">MESSAGE</label>
            <textarea 
              rows={4} 
              placeholder="Write your message here..." 
              className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}