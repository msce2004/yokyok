import { motion } from "framer-motion";
import { ExternalLink, Github, MousePointerClick } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface ProjectProps {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  type: "academy" | "company";
}

interface ProjectCardProps {
  project: ProjectProps;
  index: number;
  techIcons: Record<string, string>;
}

const ProjectCard = ({ project, index, techIcons }: ProjectCardProps) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="backdrop-blur-lg bg-white/30 dark:bg-neutral-800/30 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-white/20 dark:border-neutral-700/20"
    >
      <div className="h-56 overflow-hidden rounded-lg mb-4 relative">
        <div className="absolute top-2 right-2 bg-primary-500/70 dark:bg-primary-400/70 px-4 py-2 rounded-full shadow-md flex items-center gap-2">
          <MousePointerClick size={16} className="text-white-500" />
          <span className="text-sm font-medium">Hover me</span>
        </div>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
          <div className="flex gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
                aria-label={t("projects.viewProject")}
              >
                <ExternalLink className="text-white" size={18} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
                aria-label={t("projects.viewCode")}
              >
                <Github className="text-white" size={18} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="p-6">
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-100/30 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 mb-3 inline-block">
          {project.type === "academy"
            ? t("projects.academic")
            : t("projects.company")}
        </span>

        <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          {project.title}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-300 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/30 dark:bg-neutral-700/30 backdrop-blur-sm text-neutral-800 dark:text-neutral-200 flex items-center gap-1"
            >
              {techIcons[tech] && (
                <i className={`${techIcons[tech]} text-sm`} />
              )}
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;