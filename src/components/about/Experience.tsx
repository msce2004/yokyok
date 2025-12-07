import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const Experience = () => {
  const { t } = useTranslation();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  // Explicitly cast the translation results to arrays
  const experienceItems = t("about.experienceItems", {
    returnObjects: true,
  }) as Array<{
    title: string;
    company: string;
    period: string;
    description: string;
  }>;

  const educationItems = t("about.educationItems", {
    returnObjects: true,
  }) as Array<{
    degree: string;
    institution: string;
    period: string;
    description: string;
  }>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Work Experience */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="card h-full">
          <div className="flex items-center mb-8">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/50 mr-4">
              <Briefcase
                className="text-primary-500 dark:text-primary-400"
                size={24}
              />
            </div>
            <h3 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
              {t("about.experience")}
            </h3>
          </div>

          <div className="space-y-8">
            {experienceItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-8 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gradient-to-b from-transparent via-primary-400 to-transparent dark:via-primary-600"
              >
                <div className="absolute left-0 top-1 -translate-x-1/2 transform">
                  <div className="absolute h-4 w-4 rounded-full bg-primary-500/80 dark:bg-primary-400/80 animate-ping"></div>
                  <div className="h-4 w-4 rounded-full bg-primary-500 dark:bg-primary-400 dark:ring-primary-900/50 relative z-10"></div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">
                    {item.company}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {item.period}
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-300 mt-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Education */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="card h-full">
          <div className="flex items-center mb-8">
            <div className="p-2 rounded-lg bg-secondary-100 dark:bg-secondary-900/50 mr-4">
              <GraduationCap
                className="text-secondary-500 dark:text-secondary-400"
                size={24}
              />
            </div>
            <h3 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
              {t("about.education")}
            </h3>
          </div>

          <div className="space-y-8">
            {educationItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-8 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gradient-to-b from-transparent via-secondary-400 to-transparent dark:via-secondary-600"
              >

                <div className="absolute left-0 top-1 -translate-x-1/2 transform">
                  <div className="absolute h-4 w-4 rounded-full bg-secondary-500/80 dark:bg-secondary-400/80 animate-ping"></div>
                  <div className="h-4 w-4 rounded-full bg-secondary-500 dark:bg-secondary-400 dark:ring-secondary-900/50 relative z-10"></div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.degree}
                  </h4>
                  <p className="text-secondary-600 dark:text-secondary-400 font-medium">
                    {item.institution}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {item.period}
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-300 mt-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Experience;
