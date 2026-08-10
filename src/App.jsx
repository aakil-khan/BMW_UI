import useTheme from "./hooks/useTheme";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import DriftExperience from "./components/DriftExperience";
import Design from "./components/Design";
import Performance from "./components/Performance";
import Technology from "./components/Technology";
import Gallery from "./components/Gallery";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <main
      className={`min-h-screen transition-colors duration-700 ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#e8e9eb] text-[#111111]"
      }`}
    >
      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />


      <Hero darkMode={darkMode} />

     <Experience darkMode={darkMode} />

      <DriftExperience darkMode={darkMode} />

      <Design darkMode={darkMode} />

      <Performance darkMode={darkMode} />

      <Technology darkMode={darkMode} />

      <Gallery darkMode={darkMode} />

      <CTA darkMode={darkMode} />

      <Footer darkMode={darkMode} />
    </main>
  );
}

export default App;