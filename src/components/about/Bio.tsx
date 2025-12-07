import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Mail, Map, Smartphone, GraduationCap } from "lucide-react";

const Bio = () => {
  const { t } = useTranslation();

  const contactInfo = [
    { label: "Email", value: "email@example.com", icon: Mail },
    { label: "Location", value: "Phnom Penh, Cambodia", icon: Map },
    { label: "Phone", value: "+855 123 456 789", icon: Smartphone },
    { label: "Degree", value: "Associate Degree Web Development", icon: GraduationCap },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      {/* Bio Text Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title font-semibold mb-6">{t("about.title")}</h2>
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed">
          {t("about.bio")}
        </p>

        {/* Contact Info Grid - Styled like in the image */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          {contactInfo.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex flex-col">
              <span className="text-sm text-primary-500 mb-1 flex items-center gap-2">
                <Icon size={16} className="text-primary-500" />
                {label}
              </span>
              <span className="text-neutral-800 dark:text-neutral-200 font-medium">
                {value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Profile Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto w-full max-w-xs"
      >
        {/* Main Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Profile"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Simplified decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-transparent opacity-60"></div>
        </div>

        {/* Animated glow effects */}
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-500 rounded-full -z-10 opacity-60 blur-xl"
        ></motion.div>
        <motion.div
          initial={{ scale: 0.8, rotate: 10 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="absolute -top-4 -left-4 w-20 h-20 bg-secondary-500 rounded-full -z-10 opacity-60 blur-xl"
        ></motion.div>
      </motion.div>
    </div>
  );
};

export default Bio;
