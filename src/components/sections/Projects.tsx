import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Code2 } from 'lucide-react';
import { PROJECTS as MOCK_PROJECTS } from '@/src/constants/data';
import { getProjects } from '@/src/services/firestore';
import { Project } from '@/src/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);

  useEffect(() => {
    const fetchProjects = async () => {
      const data = await getProjects();
      if (data.length > 0) {
        setProjects(data);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Projects</h2>
            <p className="text-muted-foreground">A selection of my recent work and open-source contributions.</p>
          </div>
          <Button variant="ghost" className="gap-2">
            View All Projects <ExternalLink className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5">
                <div className="relative aspect-video overflow-hidden bg-[#0d0d0f] p-4 border-b border-white/5">
                  <div className="flex gap-1.5 mb-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
                  </div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full rounded-md opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    {project.githubUrl && (
                      <Button size="icon" variant="secondary" className="rounded-full">
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                          <Github className="w-5 h-5" />
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="icon" variant="secondary" className="rounded-full">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-2">
                      {project.tags.slice(0, 2).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px] uppercase tracking-wider">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                </CardHeader>
                <CardFooter className="pt-0">
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] text-muted-foreground">#{tag}</span>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
