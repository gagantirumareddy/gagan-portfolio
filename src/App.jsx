import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ECESection from './components/ECESection';
import SoftwareSection from './components/SoftwareSection';
import SkillsOverview from './components/SkillsOverview';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080A09] text-[#F5F5F0]">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ECESection />
        <SoftwareSection />
        <SkillsOverview />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
