import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  ExternalLink,
  ArrowDown,
  Download,
} from "lucide-react";

const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1vch3SpElHufqFR3D_EYIwHCfMGcFGSMb";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary font-mono text-sm mb-4 tracking-widest uppercase">
            Full-Stack Developer
          </p>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="text-foreground">Bhargav</span>{" "}
            <span className="text-gradient glow-text">Akkeni</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Building scalable web applications with modern technologies.
            Passionate about clean code, intuitive user experiences, and solving
            real-world problems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold glow-border"
            asChild
          >
            <a href="#contact">Get In Touch</a>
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
          <Button
            size="lg"
            variant="outline"
            className="border-border hover:border-primary/50 hover:text-black"
            asChild
          >
            <a href="#projects">View Projects</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center justify-center gap-5"
        >
          <a
            href="https://linkedin.com/in/bhargavakkeni"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            title="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="https://github.com/bhargavakkeni"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            title="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.hackerrank.com/profile/bhargavakkeni"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            title="HackerRank"
          >
            <ExternalLink size={22} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 top-[108%] -translate-x-1/2"
        >
          <a
            href="#skills"
            className="text-muted-foreground hover:text-primary transition-colors animate-bounce block"
          >
            <ArrowDown size={26} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
