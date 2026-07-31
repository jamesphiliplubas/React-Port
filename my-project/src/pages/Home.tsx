import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/about';
import Project from '../components/Project';
import Contact from '../components/contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <Navbar />
      <Hero />
      <About />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
}