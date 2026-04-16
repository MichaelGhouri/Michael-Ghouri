import { Terminal, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="h-16 border-t bg-background flex items-center justify-between px-10 text-[0.75rem] text-muted-foreground">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span>Systems Operational</span>
      </div>
      
      <div className="hidden md:block">
        © {new Date().getFullYear()} Michael Ghouri. Built with React & Firebase.
      </div>

      <div className="flex items-center gap-6">
        <a href="#" className="hover:text-primary transition-colors">GitHub</a>
        <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-primary transition-colors">Twitter</a>
      </div>
    </footer>
  );
}
