import { CommandPalette } from "./components/ui/CommandPalette";
import Navbar from "./components/ui/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Projects from "./components/sections/Projects";
import Hobbies from "./components/sections/Hobbies";
import Contact from "./components/sections/Contact";
import useTheme from "./hooks/useTheme";
import { LanguageProvider } from "./contexts/LanguageContext";

const App = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <LanguageProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to main content
      </a>
      <CommandPalette isDark={isDark} toggleTheme={toggleTheme} />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main id="main-content" className="mx-auto max-w-[1120px] px-6">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Hobbies />
        <Contact />
      </main>
    </LanguageProvider>
  );
};

export default App;
