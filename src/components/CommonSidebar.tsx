import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

interface CommonSidebarProps {
  sectionColor: string;
  textColor: string;
  iconColor: string;
  lineColor: string;
}

const CommonSidebar: React.FC<CommonSidebarProps> = ({
  sectionColor,
  textColor,
  iconColor,
  lineColor,
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState("");

  const copyToClipboard = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setTooltipText(message);
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
      setTooltipText("Failed to copy");
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
    }
  };

  return (
    <>
      {/* Left Social Media Icons - Responsive positioning */}
      <div className="hidden md:block fixed left-2 lg:left-4 xl:left-6 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col space-y-3 xl:space-y-4">
          {[
            {
              name: "GitHub",
              icon: "/photo/github.png",
              url: "https://github.com/samridhiAgrawal",
            },
            {
              name: "Email",
              icon: "/photo/email.png",
              url: "copy",
              email: "samridhiagrawal442@gmail.com",
            },
            {
              name: "LinkedIn",
              icon: "/photo/linkedin.png",
              url: "https://www.linkedin.com/in/samridhi-agrawal/",
            },
          ].map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url === "copy" ? "#" : social.url}
              target={social.name === "Email" ? "_self" : "_blank"}
              rel={social.name === "Email" ? "" : "noopener noreferrer"}
              onClick={(e) => {
                if (social.name === "Email" && social.email) {
                  e.preventDefault();
                  copyToClipboard(social.email, "Email copied to clipboard!");
                }
              }}
              className={`w-12 h-12 xl:w-14 xl:h-14 border-2 bg-white border-[#${iconColor}] rounded-full flex items-center justify-center hover:bg-[#${iconColor}] hover:text-[#${sectionColor}] transition-all duration-300 cursor-pointer shadow-lg relative`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img
                src={social.icon}
                alt={social.name}
                className="w-6 h-6 xl:w-8 xl:h-8 object-contain"
              />

              {/* Tooltip for Email */}
              {social.name === "Email" && showTooltip && (
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-50">
                  {tooltipText}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>

      {/* Right Email - Responsive positioning */}
      <div className="hidden md:block fixed right-2 lg:right-4 xl:right-6 top-1/2 transform -translate-y-1/2 z-50">
        <motion.a
          ref={ref}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            copyToClipboard(
              "samridhiagrawal442@gmail.com",
              "Email copied to clipboard!"
            );
          }}
          className={`text-[#${textColor}] font-semibold text-sm xl:text-base writing-mode-vertical-rl transform rotate-180 hover:text-[#${iconColor}] transition-colors duration-300 cursor-pointer relative`}
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          samridhiagrawal442@gmail.com
          {/* Tooltip for Right Email */}
          {showTooltip && (
            <div className="absolute -left-16 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-50">
              {tooltipText}
              <div className="absolute top-1/2 right-full transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-800"></div>
            </div>
          )}
        </motion.a>
      </div>

      {/* Right Vertical Line - Responsive positioning */}
      <div
        className={`hidden md:block fixed right-2 lg:right-4 xl:right-6 top-0 bottom-0 w-px bg-[#${lineColor}] z-50`}
      ></div>
    </>
  );
};

export default CommonSidebar;
