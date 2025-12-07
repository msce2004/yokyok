import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { LayoutDashboard, Database, Layers } from "lucide-react";
import SkillCard from "../components/skills/SkillCard";

interface SkillBadgeProps {
  name: string;
  iconClass?: string;
}

const SkillBadge = ({ name, iconClass }: SkillBadgeProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3 }}
    className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-neutral-800 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
    title={name}
  >
    {iconClass && <i className={`${iconClass} text-lg`}></i>}
    <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
      {name}
    </span>
  </motion.div>
);

const Skills = () => {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t("nav.skills")} | ${t("home.name")} - ${t(
      "home.title"
    )}`;
  }, [t]);

  const frontendSkills = [
    {
      name: "React",
      level: 95,
      iconClass: "devicon-react-original colored",
    },
    {
      name: "TypeScript",
      level: 90,
      iconClass: "devicon-typescript-original colored",
    },
    {
      name: "HTML/CSS",
      level: 95,
      iconClass: "devicon-html5-plain colored",
    },
    {
      name: "Tailwind CSS",
      level: 90,
      iconClass: "devicon-tailwindcss-plain colored",
    },
    {
      name: "Next.js",
      level: 85,
      iconClass: "devicon-nextjs-plain",
    },
  ];

  const backendSkills = [
    {
      name: "Node.js",
      level: 90,
      iconClass: "devicon-nodejs-plain colored",
    },
    {
      name: "Express",
      level: 85,
      iconClass: "devicon-express-original",
    },
    {
      name: "PostgreSQL",
      level: 80,
      iconClass: "devicon-postgresql-plain colored",
    },
    {
      name: "MongoDB",
      level: 75,
      iconClass: "devicon-mongodb-plain colored",
    },
    {
      name: "GraphQL",
      level: 70,
      iconClass: "devicon-graphql-plain colored",
    },
  ];

  const otherSkills = [
    {
      name: "Git/GitHub",
      level: 90,
      iconClass: "devicon-git-plain colored",
    },
    {
      name: "Docker",
      level: 75,
      iconClass: "devicon-docker-plain colored",
    },
    {
      name: "Figma",
      level: 80,
      iconClass: "devicon-figma-plain",
    },
    { name: "Agile/Scrum", level: 85 },
    { name: "CI/CD", level: 70 },
  ];

  const otherTechSkills = [
    {
      name: "Jest",
      iconClass: "devicon-jest-plain colored",
    },
    {
      name: "Redux",
      iconClass: "devicon-redux-original colored",
    },
    {
      name: "Webpack",
      iconClass: "devicon-webpack-plain colored",
    },
    {
      name: "Figma",
      iconClass: "devicon-figma-plain colored",
    },
    {
      name: "Firebase",
      iconClass: "devicon-firebase-plain colored",
    },
    { name: "SEO", iconClass: "devicon-google-plain colored" },
    {
      name: "Sass/SCSS",
      iconClass: "devicon-sass-original colored",
    },
    {
      name: "Vue.js",
      iconClass: "devicon-vuejs-plain colored",
    },
    {
      name: "WordPress",
      iconClass: "devicon-wordpress-plain colored",
    },
  ];

  return (
    <div className="container-custom py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="section-title font-semibold inline-block">
          {t("skills.title")}
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mt-4">
          These are the technologies and tools I work with to create modern web
          applications.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <SkillCard
          title={t("skills.frontend")}
          icon={
            <LayoutDashboard
              size={24}
              className="text-primary-500 dark:text-primary-400"
            />
          }
          skills={frontendSkills}
          color="primary-500"
          colorDark="primary-400"
        />

        <SkillCard
          title={t("skills.backend")}
          icon={<Database size={24} />}
          skills={backendSkills}
          color="secondary-500"
          colorDark="secondary-400"
        />

        <SkillCard
          title={t("skills.other")}
          icon={<Layers size={24} />}
          skills={otherSkills}
          color="primary-500"
          colorDark="primary-400"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 p-8 bg-primary-50 dark:bg-primary-900/20 rounded-xl shadow-sm"
      >
        <h3 className="text-xl font-bold text-primary-800 dark:text-primary-300 mb-4">
          Other Technologies & Skills
        </h3>
        <div className="flex flex-wrap gap-3">
          {otherTechSkills.map((skill, index) => (
            <SkillBadge
              key={index}
              name={skill.name}
              iconClass={skill.iconClass}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;
