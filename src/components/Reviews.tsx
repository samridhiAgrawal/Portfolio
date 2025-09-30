import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Reviews: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const reviews = [
    {
      text: "WONDERFUL SERVICE",
      client: "Client Name Here",
    },
    {
      text: "AMAZING SELLER!!!",
      client: "Client Name Here",
    },
    {
      text: "GREAT EXPERIENCE. THANK YOU",
      client: "Client Name Here",
    },
    {
      text: "EXCELLENT WORK",
      client: "Client Name Here",
    },
    {
      text: "VERY PROFESSIONAL",
      client: "Client Name Here",
    },
    {
      text: "HIGHLY RECOMMENDED",
      client: "Client Name Here",
    },
  ];

  return (
    <section
      id="reviews"
      className="py-20 bg-gray-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-8">
            Some Reviews
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotate: -5 }}
              animate={
                inView
                  ? { opacity: 1, y: 0, rotate: Math.random() * 10 - 5 }
                  : { opacity: 0, y: 50, rotate: -5 }
              }
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: "easeOut",
                rotate: { duration: 0.5, delay: index * 0.1 + 0.3 },
              }}
              className="bg-yellow-400 p-6 rounded-lg relative group hover:scale-105 transition-transform duration-300"
              style={{ transform: `rotate(${Math.random() * 10 - 5}deg)` }}
            >
              <div className="text-center">
                <p className="text-gray-800 font-bold text-lg mb-2">
                  {review.text}
                </p>
                <p className="text-gray-600 text-sm">{review.client}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
