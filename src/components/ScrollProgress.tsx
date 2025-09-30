import { useEffect, useState } from "react";

const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState("hero");

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);

      // Determine current section based on scroll position
      const sections = [
        { id: "hero", element: document.getElementById("hero") },
        { id: "about", element: document.getElementById("about") },
        { id: "projects", element: document.getElementById("projects") },
        { id: "skills", element: document.getElementById("skills") },
        { id: "contact", element: document.getElementById("contact") },
      ];

      let current = "hero";
      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section.id;
            break;
          }
        }
      }
      setCurrentSection(current);
    };

    window.addEventListener("scroll", updateScrollProgress);
    updateScrollProgress(); // Initial call

    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  const getProgressBarColor = () => {
    switch (currentSection) {
      case "hero":
        return "bg-red-500"; // Red for Hero
      case "about":
        return "bg-cyan-500"; // Cyan for About
      case "projects":
        return "bg-green-500"; // Green for Projects
      case "skills":
        return "bg-green-600"; // Darker green for Skills
      case "contact":
        return "bg-[#dfb66d]"; // Custom gold color for Contact
      default:
        return "bg-red-500";
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
      <div
        className={`h-full transition-all duration-300 ease-out ${getProgressBarColor()}`}
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};

export default ScrollProgress;
