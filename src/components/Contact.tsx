import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Contact: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="bg-[#434343]">
      {/* Main Content */}
      <section
        id="contact"
        className="py-16 sm:py-20 relative overflow-hidden flex items-center bg-#434343"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center space-y-6 sm:space-y-8"
          >
            {/* Small Heading */}
            <h3 className="text-base sm:text-lg font-medium text-[#dfb66d] tracking-wide">
              Get in touch
            </h3>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#faebcc] mb-6 sm:mb-8">
              Let's Work Together
            </h2>

            {/* Description */}
            <p className="text-[#faebcc] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto px-4">
              I'm open for new opportunities - especially ambitious or large
              projects. However, my inbox is always open. Whether you have a
              question or just want to say hi, I'll try my best to get back to
              you!
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
