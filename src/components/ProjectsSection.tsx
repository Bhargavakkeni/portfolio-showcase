import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Skoop",
    subtitle: "Video, Content & CRM Platform for LinkedIn",
    description:
      "Worked on and maintained a full-stack production platform, contributing to the website, Chrome extension, CRM dashboard, and Node.js/Express backend powered by MySQL.",
    tech: [
      "Node.js",
      "Express.js",
      "MySQL",
      "JavaScript",
      "Chrome Extension APIs",
      "Razorpay",
    ],
    highlights: [
      "Implemented dynamic video backgrounds for video recording and AI-powered content generation",
      "Enhanced CRM dashboard flows with affiliate and distributor features",
      "Integrated Razorpay subscriptions with coupon support and AppSumo lifetime licensing",
      "Developed a campaign-focused landing page to improve user onboarding",
    ],
  },
  {
    title: "Domain Marketplace",
    subtitle: "Full-Stack E-Commerce Platform",
    description:
      "Built a Next.js-based full-stack domain marketplace similar to GoDaddy, enabling domain search, purchase, and checkout with secure authentication and payments.",
    tech: ["Next.js", "JavaScript", "JWT", "Domain APIs", "Mollie"],
    highlights: [
      "Integrated third-party domain APIs with real-time search and availability",
      "Implemented JWT-based authentication and protected user flows",
      "Built search UI, cart, and checkout experience for domain purchases",
      "Integrated Mollie payment gateway for secure transactions",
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
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">
            Featured Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Projects
          </h2>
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
                  <p className="text-sm text-muted-foreground">
                    {project.subtitle}
                  </p>
                </div>
                {/* <ExternalLink size={20} className="text-muted-foreground group-hover:text-primary transition-colors mt-1" /> */}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-2 mb-6">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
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
