import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { useEffect, useState } from "react";

const Hero = () => {
  const { t } = useTranslation();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) {
        setGreeting(t("home.morning_greeting"));
      } else if (hour < 18) {
        setGreeting(t("home.afternoon_greeting"));
      } else {
        setGreeting(t("home.evening_greeting"));
      }
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 3600000); 
    return () => clearInterval(interval);
  }, [t]);

  const typewriterWords = t("home.typewriter", { returnObjects: true });
  const [typewriterText] = useTypewriter({
    words: Array.isArray(typewriterWords) ? typewriterWords : [typewriterWords],
    loop: true,
    delaySpeed: 2000,
    typeSpeed: 70,
    deleteSpeed: 50,
  });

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

  return (
    <section className="min-h-[95vh] flex items-center justify-center bg-gradient-to-br from-white to-neutral-100 dark:from-neutral-900 dark:to-neutral-950">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="px-4 py-2 bg-primary-500/10 dark:bg-primary-400/10 rounded-full mb-6"
            >
              <span className="text-primary-600 dark:text-primary-400 font-medium">
                {greeting}
              </span>
            </motion.div>

            {/* Name with highlight */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl py-2
               font-bold mb-4 bg-gradient-to-r from-neutral-800 dark:from-neutral-100 to-neutral-600 dark:to-neutral-300 bg-clip-text text-transparent"
            >
              {t("home.name")}
            </motion.h1>

            {/* Title with animated underline */}
            <motion.div variants={itemVariants} className="mb-6">
              <h2 className="text-2xl md:text-3xl py-2 font-semibold text-neutral-700 dark:text-neutral-300 inline-block relative">
                {t("home.title")}
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5, delay: 0.8 }}
                  className="absolute bottom-0 left-0 h-1 rounded bg-primary-500 dark:bg-primary-400"
                  style={{ originX: 0 }}
                />
              </h2>
            </motion.div>

            {/* Typewriter */}
            <motion.div
              variants={itemVariants}
              className="text-xl md:text-2xl font-medium mb-8 h-8 text-primary-500 dark:text-primary-400"
            >
              <span>{typewriterText}</span>
              <Cursor cursorStyle="▋" cursorColor="currentColor" />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-neutral-600 dark:text-neutral-400 max-w-md mb-10 leading-relaxed"
            >
              {t("home.subtitle")}
            </motion.p>

            {/* Buttons - Now in vertical stack on mobile */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-none"
            >
              <Link
                to="/projects"
                className="button-primary flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary-500/20"
              >
                <span>{t("home.cta")}</span>
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                className="button-outline flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border-2 border-neutral-300 dark:border-neutral-700 font-medium transition-all hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10"
              >
                <span>{t("home.contact")}</span>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-200 to-primary-500 dark:from-primary-900 dark:to-primary-600 opacity-20 blur-3xl"></div>
              <img
                src="https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Developer"
                className="relative z-10 w-full h-full rounded-2xl object-cover shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
