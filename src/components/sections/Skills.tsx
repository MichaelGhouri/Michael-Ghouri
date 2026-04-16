import { motion } from 'motion/react';
import { SKILLS } from '@/src/constants/data';
import { Badge } from '@/components/ui/badge';

export default function Skills() {
  const categories = ['Frontend', 'Backend', 'Tools', 'Soft Skills'] as const;

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Technical Arsenal</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I specialize in the modern web ecosystem, with a focus on performance, 
            scalability, and exceptional user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border bg-card hover:bg-accent/50 transition-colors"
            >
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === category).map(skill => (
                  <span key={skill.name} className="skill-tag">
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee or extra visual element */}
        <div className="mt-20 py-10 border-y overflow-hidden relative">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...SKILLS, ...SKILLS].map((skill, i) => (
              <span key={i} className="text-4xl md:text-6xl font-black text-muted/20 uppercase tracking-tighter">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
