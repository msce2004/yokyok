import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import ProjectCard, { ProjectProps } from "../components/projects/ProjectCard";

const Projects = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    document.title = `${t("nav.projects")} | ${t("home.name")} - ${t(
      "home.title"
    )}`;
  }, [t]);

  // Technology to icon mapping
  const techIcons: Record<string, string> = {
    React: "devicon-react-original colored",
    "Node.js": "devicon-nodejs-plain colored",
    MongoDB: "devicon-mongodb-plain colored",
    Express: "devicon-express-original",
    Stripe: "devicon-stripe-original",
    Firebase: "devicon-firebase-plain colored",
    "Tailwind CSS": "devicon-tailwindcss-plain colored",
    TypeScript: "devicon-typescript-plain colored",
    "Next.js": "devicon-nextjs-plain",
    GraphQL: "devicon-graphql-plain colored",
    PostgreSQL: "devicon-postgresql-plain colored",
    "React Native": "devicon-react-original colored",
    Redux: "devicon-redux-original colored",
    "D3.js": "devicon-d3js-plain colored",
    "Vue.js": "devicon-vuejs-plain colored",
  };

  const projects: ProjectProps[] = [
    {
      id: "project1",
      type: "academy",
      title: "E-Commerce Website",
      description:
        "A full-featured e-commerce platform with shopping cart, user authentication, and payment processing.",
      image:
        "https://images.pexels.com/photos/6956800/pexels-photo-6956800.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/project1",
    },
    {
      id: "project2",
      type: "company",
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates and team functionality.",
      image:
        "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/project2",
    },
    {
      id: "project3",
      type: "academy",
      title: "Weather Dashboard",
      description:
        "A weather application that displays current conditions and forecasts for locations worldwide.",
      image:
        "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "OpenWeather API", "Chart.js", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/project3",
    },
    {
      id: "project4",
      type: "company",
      title: "Social Media Platform",
      description:
        "A social networking application with profiles, posts, comments, and real-time notifications.",
      image:
        "https://images.pexels.com/photos/3194519/pexels-photo-3194519.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Next.js", "GraphQL", "PostgreSQL", "TypeScript"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/project4",
    },
    {
      id: "project5",
      type: "academy",
      title: "Health & Fitness Tracker",
      description:
        "An application for tracking workouts, nutrition, and health metrics with data visualization.",
      image:
        "https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React Native", "Redux", "Firebase", "D3.js"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/project5",
    },
    {
      id: "project6",
      type: "company",
      title: "Recipe Sharing Platform",
      description:
        "A community platform for sharing and discovering recipes with search and filtering capabilities.",
      image:
        "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Vue.js", "Node.js", "MongoDB", "Express"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example/project6",
    },
  ];

  const categories = [
    "all",
    ...new Set(projects.flatMap((p) => p.technologies)),
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.technologies.includes(filter));

  return (
    <div className="container-custom py-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="section-title font-semibold inline-block">
          {t("projects.title")}
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mt-4">
          Here are some of my recent projects. Each one demonstrates different
          skills and technologies.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2 mb-12"
      >
        {categories.map((category, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
              filter === category
                ? "bg-primary-500 dark:bg-primary-600 text-white shadow-md"
                : "bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700"
            }`}
          >
            {techIcons[category] ? (
              <i className={`${techIcons[category]} text-lg`} />
            ) : (
              <span className="w-5 h-5 flex items-center justify-center">
                •
              </span>
            )}
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            techIcons={techIcons}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
