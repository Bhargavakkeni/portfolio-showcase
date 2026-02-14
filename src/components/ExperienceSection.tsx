import { motion } from "framer-motion";
import { Calendar, Building, Trophy, Sparkles } from "lucide-react";

const experience = [
  {
    role: "Associate Software Engineer",
    company: "Appfoster Innovations",
    period: "Sep 2024 - Present",
    description:
      "Working on full-stack apps, Chrome extensions, and AI features across multiple projects, contributing to both frontend and backend systems.",
  },
  {
    role: "Associate Software Engineer Intern",
    company: "Appfoster Innovations",
    period: "Mar 2024 - Aug 2024",
    description:
      "Contributed to web applications using NestJS, React, and Laravel, focusing on backend APIs, security, and e-commerce integrations.",
  },
];

interface ExperienceItemProps {
  role: string;
  company: string;
  period: string;
  description: string;
  index: number;
}

function ExperienceItem({
  role,
  company,
  period,
  description,
  index,
}: ExperienceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-8 pb-12 last:pb-0 border-l border-border"
    >
      <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background" />

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mb-2">
        <h3 className="text-xl font-bold text-foreground">{role}</h3>
        <span className="hidden sm:block text-muted-foreground">•</span>
        <div className="flex items-center text-primary font-medium">
          <Building className="w-4 h-4 mr-1.5 shrink-0" />
          {company}
        </div>
      </div>

      <div className="flex items-center text-sm text-muted-foreground mb-4">
        <Calendar className="w-4 h-4 mr-1.5 shrink-0" />
        {period}
      </div>

      <p className="text-muted-foreground leading-relaxed max-w-3xl">
        {description}
      </p>
    </motion.div>
  );
}

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-18 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">
            Professional Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Experience
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-colors">
              <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                <Trophy className="text-primary w-5 h-5 shrink-0" />
                Education
              </h4>
              <div className="mb-4">
                <p className="font-semibold text-foreground">B.Tech in CSE</p>
                <p className="text-sm text-muted-foreground">
                  Sir C R Reddy College of Engineering
                </p>
                <p className="text-sm text-primary/80 mt-1">2019 - 2023</p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-colors">
              <h4 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                <Sparkles className="text-primary w-5 h-5 shrink-0" />
                Awards
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  Code Kaze Merit Certificate (Rank 1594)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  HackerRank 5-star (Python, Java, SQL)
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 pt-2"
          >
            <div className="rounded-xl border border-border bg-card p-8 hover:border-primary/30 transition-colors">
              <div className="space-y-2">
                {experience.map((job, i) => (
                  <ExperienceItem key={i} {...job} index={i} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
