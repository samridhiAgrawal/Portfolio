import { ThemeProvider } from "./contexts/ThemeContext";
import { CursorProvider } from "./contexts/CursorContext";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CommonSidebar from "./components/CommonSidebar";
import ScrollProgress from "./components/ScrollProgress";

function App() {
  return (
    <ThemeProvider>
      <CursorProvider>
        <SmoothScroll />
        <CustomCursor />
        <div className="App min-h-screen transition-colors duration-300 overflow-x-hidden">
          {/* Scroll Progress Bar */}
          <ScrollProgress />

          {/* Global Sidebar */}
          <CommonSidebar
            sectionColor="f3f4f6"
            textColor="fff"
            iconColor="ef4444"
            lineColor="ef4444"
          />

          {/* <Header /> */}
          <main className="w-full">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
          </main>
        </div>
      </CursorProvider>
    </ThemeProvider>
  );
}

export default App;
