import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Skoop',
    subtitle: 'Social Networking Platform',
    description:
      'Built a full-stack social networking app with real-time interactions. Features include user authentication, post creation with media uploads, infinite scroll feeds, and a responsive UI optimized for mobile and desktop.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'REST APIs'],
    highlights: [
      'Real-time feed with infinite scroll',
      'Secure JWT-based authentication',
      'Media upload & cloud storage integration',
    ],
  },
  {
    title: 'Domain Marketplace',
    subtitle: 'E-Commerce Platform',
    description:
      'Developed an online marketplace for buying and selling domain names. Integrated Stripe for secure payments, built admin dashboards, and implemented search with advanced filtering.',
    tech: ['React.js', 'Spring Boot', 'PostgreSQL', 'Stripe', 'Docker', 'AWS'],
    highlights: [
      'Stripe payment integration',
      'Admin dashboard with analytics',
      'Dockerized deployment on AWS',
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">Featured Work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group rounded-xl border border-border bg-card p-8 hover:border-primary/40 hover:glow-border transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                </div>
                <ExternalLink size={20} className="text-muted-foreground group-hover:text-primary transition-colors mt-1" />
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

              <ul className="space-y-2 mb-6">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-mono rounded bg-secondary text-primary/80 border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
