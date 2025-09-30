import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Projects: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const journeyExperiences = [
    {
      title: "Software Engineer-FrontEnd",
      company: "Accacia.ai",
      period: "NOV 2022-PRESENT",
      achievements: [
        {
          main: "Architected an internal AI-powered automation tool.",
          sub: [
            "Built AI-driven workflows for **SaaS outreach**, using **AI prompting** to automate **lead generation, campaign setup, and communication drafting**.",
            "Designed UI and process flows with AI prompting for **onboarding, AI-generated company data, campaign creation, and automated email workflows**.",
          ],
        },
        {
          main: "Delivered **production-ready analytics dashboards**, implementing:",
          sub: [
            "Delivered **5 dashboards in 2 weeks**, improving development efficiency and user experience.",
            "Flexible, role-based **drag-and-drop dashboards** using **React.js, react-grid-layout, and dnd kit**.",
          ],
        },
        {
          main: "End-to-end frontend development of **Emission Calculator, Company Management, Asset Management, Docubox, Dashboards, Reports Engine, and ESG module**.",
        },
        {
          main: "Optimized **API management** using **Tanstack Query** with **Axios**, implementing:",
          sub: [
            "Automatic handling of `isLoading`/`isError` states and retry logic.",
            "Parallel query execution and response normalization.",
            "**40% reduction** in API-related code complexity.",
          ],
        },
        {
          main: "Engineered **dynamic table system** with **Material React Table**, including:",
          sub: [
            "Universal component handling tabs, conditional columns, and row editing.",
            "Real-time data synchronization with outer components.",
            "**40% faster** implementation of complex table requirements.",
          ],
        },
        {
          main: "Developed **interactive data visualizations** using **ECharts**, featuring:",
          sub: [
            "Custom event listeners for real-time emission recalculations.",
            "Dynamic chart updates based on selected data points.",
          ],
        },
        {
          main: "**Reduced UI bugs by 70%** through React optimizations and state management improvements.",
        },
        {
          main: "Introduced **lazy loading** and **route-based code splitting** in React, improving initial load time for key views by **40%**.",
        },
      ],
    },
    {
      title: "System Engineer",
      company: "Tata Consultancy Services",
      period: "OCT 2021-SEP 2022",
      achievements: [
        {
          main: "Converted and optimized **SQL queries to MongoDB queries**, merging data for seamless operations.",
        },
        {
          main: "Provided support to users and **Walmart** store managers, resolving issues and ensuring smooth workflows.",
        },
        {
          main: "Updated and managed inventory data, improving accuracy and operational efficiency.",
        },
      ],
    },
    {
      title: "Junior Software Developer",
      company: "Cyber Infrastructure (CIS)",
      period: "JAN 2019-SEP 2021",
      achievements: [
        {
          main: "Developed a variety of web applications, specifically mentioning:",
          sub: [
            "E-commerce platforms for school materials with delivery scheduling functionality, enabling timely and organized distribution of products.",
            "City tour booking applications with automated scheduling and payment integration.",
            "Task management tools for quick, team-based task assignment and tracking.",
            "Job portals catering to both recruiters and job seekers, streamlining hiring processes.",
            "Multiple other custom applications based on client requirements.",
          ],
        },
        {
          main: "Built custom plugins and full-scale applications from scratch using **Bubble.io**, optimizing performance and user experience.",
        },
        {
          main: "Integrated payment gateways like **PayPal** and **Stripe**, increasing transaction success rates by **40%**.",
        },
        {
          main: "Delivered client-tailored solutions based on feedback, boosting customer satisfaction by **25%**.",
        },
        {
          main: "Collaborated directly with clients to gather requirements and participate in regular alignment calls, ensuring projects meet business objectives.",
        },
        {
          main: "Created a custom plugin allowing users to define and place multiple icons on objects or images, enhancing interactivity and user engagement.",
        },
      ],
    },
    {
      title: "MCA",
      company: "LNCT, Bhopal",
      period: "Agu 2017-May 2019",
      achievements: [],
    },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen">
      {/* Work Experience Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12 lg:mb-20"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              Work Experience
            </h2>
            <div className="w-16 sm:w-20 lg:w-24 h-1 bg-green-400 mx-auto rounded-full"></div>
          </motion.div>

          {/* Experience Cards */}
          <div className="space-y-12">
            {journeyExperiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.3,
                  ease: "easeOut",
                }}
                className="relative"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-[1.02]">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 lg:mb-6">
                    <div className="mb-3 lg:mb-0">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        {experience.title}
                      </h3>
                      <h4 className="text-lg sm:text-xl font-semibold text-green-400 mb-2">
                        {experience.company}
                      </h4>
                    </div>
                    <div className="bg-green-400/20 text-green-400 px-3 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-medium self-start lg:self-auto">
                      {experience.period}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-4">
                    {experience.achievements.map(
                      (achievement, achievementIndex) => (
                        <div key={achievementIndex} className="space-y-2">
                          {/* Main Point */}
                          <div className="flex items-start">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 sm:mr-4 flex-shrink-0"></div>
                            <div className="flex-1">
                              <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                                {achievement.main
                                  .split("**")
                                  .map((part, partIndex) =>
                                    partIndex % 2 === 1 ? (
                                      <strong
                                        key={partIndex}
                                        className="font-semibold text-green-300"
                                      >
                                        {part}
                                      </strong>
                                    ) : (
                                      part
                                    )
                                  )}
                              </p>

                              {/* Sub Points */}
                              {achievement.sub && (
                                <ul className="mt-3 ml-4 sm:ml-6 space-y-2">
                                  {achievement.sub.map((subPoint, subIndex) => (
                                    <li
                                      key={subIndex}
                                      className="flex items-start"
                                    >
                                      <div className="w-1.5 h-1.5 bg-green-300 rounded-full mt-2 mr-2 sm:mr-3 flex-shrink-0"></div>
                                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                        {subPoint
                                          .split("**")
                                          .map((part, partIndex) =>
                                            partIndex % 2 === 1 ? (
                                              <strong
                                                key={partIndex}
                                                className="font-semibold text-green-200"
                                              >
                                                {part}
                                              </strong>
                                            ) : (
                                              part
                                            )
                                          )}
                                      </p>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
