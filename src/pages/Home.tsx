import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/about';
import Project from '../components/Project';
import Contact from '../components/contact';
import Footer from '../components/Footer';
import profilePic from "../assets/philip.png";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Project />
      <Contact />
      <Footer />
    </>
  );
}