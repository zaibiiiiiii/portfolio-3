import { ThemeProvider } from './components/Theme/ThemeContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import OpenWork from './components/OpenWork/OpenWork';
import Services from './components/Services/Services';
import Faq from './components/Faq/Faq';
import Contact from './components/Contact/Contact';
import MobileCTA from './components/MobileCTA/MobileCTA';
import RouteLine from './components/RouteLine/RouteLine';
import useReveal from './hooks/useReveal';

const App = () => {
  useReveal();

  return (
    <>
      <RouteLine />
      <ThemeProvider>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <OpenWork />
          <Services />
          <Faq />
          <Contact />
        </main>
      </ThemeProvider>
      <MobileCTA />
    </>
  );
};

export default App;
