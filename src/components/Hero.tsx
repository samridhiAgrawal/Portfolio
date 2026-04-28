import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactTyped } from "react-typed";
import { useCursor } from "../contexts/CursorContext";
import { useRef } from "react";

const Hero: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { cursorPosition } = useCursor();

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  return (
    <motion.section
      ref={sectionRef}
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden bg-white transition-all duration-1000 ease-out"
      style={{ y, opacity }}
    >
      {/* Top Left Logo */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 z-20">
        <img
          src="/photo/self.png"
          alt="logo"
          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-red-500 rounded-full flex items-center justify-center"
        />
      </div>

      {/* Top Right CV Button and Menu */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-20 flex items-center space-x-2 sm:space-x-4">
        <button
          onClick={() => {
            // Download the PDF from public/pdf folder
            const pdfLink = document.createElement("a");
            pdfLink.href = "/pdf/samridhi_agrawal_frontend.pdf";
            pdfLink.download = "Samridhi_Agrawal_Frontend_Resume.pdf";
            pdfLink.target = "_blank";

            // If PDF doesn't exist, open HTML version as fallback
            pdfLink.onerror = () => {
              window.open("/resume.html", "_blank");
            };

            document.body.appendChild(pdfLink);
            pdfLink.click();
            document.body.removeChild(pdfLink);
          }}
          className="border-1 border-red-400 text-red-600 bg-transparent px-2 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-red-400 hover:text-white hover:border-red-400 duration-300 cursor-pointer"
        >
          Download CV
        </button>
        {/* <button className="border-none bg-transparent">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <rect x="2" y="4" width="12" height="3" rx="1.5" color="#cf4647" />
            <rect x="2" y="10" width="18" height="3" rx="1.5" color="#cf4647" />
            <rect x="2" y="16" width="14" height="3" rx="1.5" color="#cf4647" />
          </svg>
        </button> */}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 lg:space-y-8 relative z-30 order-2 lg:order-1"
          >
            <div className="space-y-3 lg:space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold text-black leading-tight">
                G'day, I'm
                <br />
                <span className="text-black">Samridhi Agrawal,</span>
              </h1>
              <div className="text-xl sm:text-2xl lg:text-3xl text-red-600 font-medium">
                <ReactTyped
                  strings={["a Front End Developer"]}
                  typeSpeed={50}
                  backSpeed={30}
                  backDelay={2000}
                  loop
                />
              </div>
            </div>
            

            <p className="text-base sm:text-lg text-black leading-relaxed max-w-2xl">
              Software Developer with 5+ years of experience building fast,
              scalable apps using React, Next.js, and Bubble.io. Proven track
              record in 0→1 product delivery and integrating Generative AI into
              real-world solutions. Focused on performance, UX, and rapid
              execution in startup environments.
            </p>

            {/* <motion.button
              className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 hover:text-white transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact me!
            </motion.button>
             */}
            {/* <button className="border-1 border-red-400 text-red-600 bg-transparent px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-400 hover:text-white hover:border-red-400 duration-300">
              Contact Me
            </button> */}https://ca.slack-edge.com/T03AMQ094MU-U04BKFM4KST-9661eecdfc41-192
          </motion.div>

          {/* Right Side - Large Purple Sphere */}
          <motion.div
            className="relative flex justify-center order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <motion.div
              className="relative z-10"
              animate={{
                x: (cursorPosition.x - window.innerWidth / 2) * 1.2,
                y: (cursorPosition.y - window.innerHeight / 2) * 1.2,
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 25,
                mass: 0.3,
              }}
            >
              <motion.div
                className="relative shadow-2xl animate-pulse-glow w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[600px]"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, #a855f7, #9333ea, #7c3aed)",
                  boxShadow:
                    "0 0 50px rgba(147, 51, 234, 0.3), inset 0 0 50px rgba(255, 255, 255, 0.1)",
                  animation:
                    "pulse-glow 3s ease-in-out infinite, breathe 4s ease-in-out infinite, morph 8s ease-in-out infinite",
                }}
                animate={{
                  borderRadius: [
                    "50% 50% 50% 50%",
                    "60% 40% 70% 30%",
                    "40% 60% 30% 70%",
                    "70% 30% 60% 40%",
                    "30% 70% 40% 60%",
                    "65% 35% 45% 55%",
                    "35% 65% 55% 45%",
                    "50% 50% 50% 50%",
                  ],
                  scaleX: [1, 1.3, 0.7, 1.2, 0.8, 1.1, 0.9, 1],
                  scaleY: [1, 0.8, 1.3, 0.9, 1.2, 0.7, 1.1, 1],
                  rotate: [0, 15, -10, 20, -15, 10, -5, 0],
                }}
                transition={{
                  borderRadius: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  scaleX: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                  scaleY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                {/* Central highlight */}
                <div
                  className="absolute top-1/4 left-1/4 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 rounded-full opacity-60 animate-pulse-highlight"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.2))",
                    animation: "pulse-highlight 2s ease-in-out infinite",
                  }}
                ></div>

                {/* Pulsating rings */}
                <div className="absolute inset-0 rounded-full animate-ring-pulse-1"></div>
                <div className="absolute inset-0 rounded-full animate-ring-pulse-2"></div>
                <div className="absolute inset-0 rounded-full animate-ring-pulse-3"></div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
