import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Mail, Map, Smartphone, Github, Linkedin, Twitter } from "lucide-react";
import ContactForm from "../components/contact/ContactForm";

const contactItems = [
  {
    icon: Mail,
    title: "Email",
    content: "email@example.com",
    href: "mailto:email@example.com",
  },
  {
    icon: Map,
    title: "Location",
    content: "Phnom Penh, Cambodia",
  },
  {
    icon: Smartphone,
    title: "Phone",
    content: "+855 123 456 789",
    href: "tel:+85512345678",
  },
];

const socialLinks = [
  { icon: Github, url: "https://github.com/yourusername", label: "GitHub" },
  {
    icon: Linkedin,
    url: "https://linkedin.com/in/yourusername",
    label: "LinkedIn",
  },
  { icon: Twitter, url: "https://twitter.com/yourusername", label: "Twitter" },
];

const Contact = () => {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t("nav.contact")} | ${t("home.name")} - ${t(
      "home.title"
    )}`;
  }, [t]);

  return (
    <div className="container-custom py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="section-title font-semibold inline-block">
          {t("contact.title")}
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mt-4">
          Feel free to reach out for collaborations, opportunities, or just to
          say hello!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col justify-between"
        >
          <div>
            <h3 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
              Get in Touch
            </h3>

            <div className="space-y-6">
              {contactItems.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full mr-4">
                    <item.icon
                      className="text-primary-600 dark:text-primary-400"
                      size={20}
                    />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                      {item.title}
                    </h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-neutral-600 dark:text-neutral-400">
                        {item.content}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Connect on Social Media
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-100 dark:bg-neutral-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 p-3 rounded-full transition-colors"
                  aria-label={social.label}
                >
                  <social.icon
                    className="text-neutral-700 dark:text-neutral-300"
                    size={24}
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;
