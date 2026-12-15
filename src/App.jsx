import { useEffect } from 'react';
import './App.css';
import Header from './components/header/Header';
import Home from './components/home/Home';
import Services from './components/services/Services';
import Skills from './components/skills/Skills';
import Portfolio from './components/portfolio/Portfolio';
import Resume from './components/resume/Resume';
import Testimonials from './components/testimonials/Testimonials';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import GoogleAnalytics from './components/GoogleAnalytics';

function App() {
  useEffect(() => {
    const aliases = {
      portfolio: "work",
      testimonials: "testimonial",
      research: "work",
      experience: "resume",
      about: "resume",
    };
    const fromUrl = window.location.hash.slice(1).toLowerCase();
    const target = document.getElementById(aliases[fromUrl] || fromUrl);
    if (target && fromUrl !== "home") {
      const frame = requestAnimationFrame(() => target.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  return (
    <main className="main">
      <GoogleAnalytics />
      <Header />
      <Home />
      <Services />
      <Skills />
      <Portfolio />
      <Resume />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
