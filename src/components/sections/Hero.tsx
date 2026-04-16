import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
              <Sparkles className="w-3 h-3" />
              Open for new opportunities
            </div>
            
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 leading-[1.1]">
              Michael <span className="text-primary">Ghouri</span>
            </h1>
            <p className="text-xl font-mono text-muted-foreground mb-8 max-w-2xl leading-relaxed uppercase tracking-widest text-sm">
              Senior System Architect & Full Stack Engineer
            </p>
            
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              Building scalable distributed systems with modern tech stacks. 
              Focused on performance, security, and developer experience.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button size="lg" className="gap-2">
                View Projects <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                Download Resume <Download className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-6">
              <a href="https://github.com/MichaelGhouri" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/michaelghouri2409/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:michael72qadeer@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
