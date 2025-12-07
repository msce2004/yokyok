import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SkillCardProps {
  title: string;
  icon: ReactNode;
  skills: Array<{
    name: string;
    level: number;
    iconClass?: string;
  }>;
  color: string;
  colorDark: string;
}

const SkillCard = ({
  title,
  icon,
  skills,
  color,
  colorDark,
}: SkillCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="card h-full"
    >
      <div
        className={`flex items-center mb-6 text-${color} dark:text-${colorDark}`}
      >
        <div className="mr-3">{icon}</div>
        <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          {title}
        </h3>
      </div>

      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                {skill.iconClass && (
                  <i className={`${skill.iconClass} text-lg mr-2`}></i>
                )}
                <span className="text-neutral-800 dark:text-neutral-200 font-medium">
                  {skill.name}
                </span>
              </div>
              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                {skill.level}%
              </span>
            </div>
            <div className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1 * index }}
                className={`h-full bg-${color} dark:bg-${colorDark} rounded`}
              ></motion.div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
    
  );
};

export default SkillCard;
