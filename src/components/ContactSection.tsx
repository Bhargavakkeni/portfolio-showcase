import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  ExternalLink,
  Download,
} from "lucide-react";

const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1vch3SpElHufqFR3D_EYIwHCfMGcFGSMb";
import { Button } from "@/components/ui/button";

const links = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/bhargavakkeni",
  },
  { icon: Github, label: "GitHub", href: "https://github.com/bhargavakkeni" },
  {
    icon: ExternalLink,
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/bhargavakkeni",
  },
  {
    icon: ExternalLink,
    label: "Salesforce",
    href: "https://www.salesforce.com/trailblazer/bhargavakkeni",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-18 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            I'm always open to discussing new opportunities, interesting
            projects, or just connecting with fellow developers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12"
        >
          <a
            href="mailto:bhargavakkeni123@gmail.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={18} /> bhargavakkeni123@gmail.com
          </a>
          <a
            href="tel:+917386967460"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone size={18} /> +91 7386967460
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          {links.map((link) => (
            <Button
              key={link.label}
              variant="outline"
              size="lg"
              className="border-border hover:border-primary/50 hover:text-black"
              asChild
            >
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <link.icon size={18} />
                {link.label}
              </a>
            </Button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold glow-border"
            asChild
          >
            <a href="mailto:bhargavakkeni123@gmail.com">Send Me an Email</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border hover:border-primary/50 hover:text-black"
            asChild
          >
            <a
              href={RESUME_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhargav_Akkeni_Resume.pdf"
              className="flex items-center gap-2"
            >
              <Download size={18} />
              Download Resume
            </a>
          </Button>
        </motion.div>

        <div className="mt-20 mb-10 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Bhargav Akkeni.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
