import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: "FRONTEND",
      skills: [
        {
          name: "React.JS",
          icon: "⚛️",
          color: "text-blue-400",
          bgColor: "bg-blue-500/20",
          borderColor: "border-blue-500/30",
        },
        {
          name: "Next.JS",
          icon: "▲",
          color: "text-black",
          bgColor: "bg-gray-500/20",
          borderColor: "border-gray-500/30",
        },
        {
          name: "Tailwind CSS",
          icon: "🎨",
          color: "text-cyan-400",
          bgColor: "bg-cyan-500/20",
          borderColor: "border-cyan-500/30",
        },
        {
          name: "HTML5",
          icon: "🌐",
          color: "text-orange-400",
          bgColor: "bg-orange-500/20",
          borderColor: "border-orange-500/30",
        },
        {
          name: "CSS3",
          icon: "💎",
          color: "text-blue-500",
          bgColor: "bg-blue-600/20",
          borderColor: "border-blue-600/30",
        },
      ],
    },
    {
      title: "LANGUAGES",
      skills: [
        {
          name: "JavaScript",
          icon: "🟨",
          color: "text-yellow-400",
          bgColor: "bg-yellow-500/20",
          borderColor: "border-yellow-500/30",
        },
        {
          name: "TypeScript",
          icon: "🔷",
          color: "text-blue-400",
          bgColor: "bg-blue-500/20",
          borderColor: "border-blue-500/30",
        },
      ],
    },
    {
      title: "AI & AUTOMATION",
      skills: [
        {
          name: "AI Prompting",
          icon: "🤖",
          color: "text-green-400",
          bgColor: "bg-green-500/20",
          borderColor: "border-green-500/30",
        },
        {
          name: "Prompt Engineering",
          icon: "🧠",
          color: "text-purple-400",
          bgColor: "bg-purple-500/20",
          borderColor: "border-purple-500/30",
        },
      ],
    },
    {
      title: "TOOLS & PLATFORMS",
      skills: [
        {
          name: "GitHub",
          icon: "🐙",
          color: "text-gray-300",
          bgColor: "bg-gray-500/20",
          borderColor: "border-gray-500/30",
        },
        {
          name: "REST APIs",
          icon: "🔗",
          color: "text-green-400",
          bgColor: "bg-green-500/20",
          borderColor: "border-green-500/30",
        },
        {
          name: "Bubble.io",
          icon: "🫧",
          color: "text-purple-400",
          bgColor: "bg-purple-500/20",
          borderColor: "border-purple-500/30",
        },
        {
          name: "Webflow",
          icon: "🌊",
          color: "text-blue-400",
          bgColor: "bg-blue-500/20",
          borderColor: "border-blue-500/30",
        },
        {
          name: "WordPress",
          icon: "W",
          color: "text-blue-500",
          bgColor: "bg-blue-600/20",
          borderColor: "border-blue-600/30",
        },
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen">
      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            ref={ref}
            className="text-center mb-12 lg:mb-20"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              Skills & Technologies
            </h2>
            <div className="w-16 sm:w-20 lg:w-24 h-1 bg-green-400 mx-auto rounded-full"></div>
          </motion.div>

          {/* Skills Categories */}
          <div className="space-y-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 0.8,
                  delay: categoryIndex * 0.2,
                  ease: "easeOut",
                }}
                className="space-y-8"
              >
                {/* Category Title */}
                <div className="text-center">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    {category.title}
                  </h3>
                  <div className="w-12 sm:w-16 h-0.5 bg-green-400 mx-auto rounded-full"></div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className={`group cursor-pointer ${skill.bgColor} ${skill.borderColor} border rounded-xl p-3 sm:p-4 lg:p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 hover:scale-105`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={
                        inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                      }
                      transition={{
                        duration: 0.6,
                        delay: categoryIndex * 0.2 + skillIndex * 0.1,
                        ease: "easeOut",
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -5,
                      }}
                    >
                      {/* Skill Content */}
                      <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
                        {/* Skill Icon */}
                        <div
                          className={`text-2xl sm:text-3xl lg:text-4xl ${skill.color} group-hover:scale-110 transition-transform duration-300`}
                        >
                          {skill.icon}
                        </div>

                        {/* Skill Name */}
                        <span className="text-white font-semibold text-xs sm:text-sm group-hover:text-green-400 transition-colors duration-300">
                          {skill.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            className="text-center mt-12 lg:mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Continuously learning and adapting to new technologies to deliver
              cutting-edge solutions and stay ahead in the rapidly evolving tech
              landscape.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
