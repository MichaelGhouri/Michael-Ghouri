import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowRight, Calendar, Clock } from 'lucide-react';
import { getBlogPosts } from '@/src/services/firestore';
import { BlogPost as BlogPostType } from '@/src/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const MOCK_POSTS = [
  {
    id: '1',
    title: 'Mastering React 19: What You Need to Know',
    excerpt: 'Explore the new features of React 19, from Server Components to the new Compiler.',
    date: 'Oct 24, 2024',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/react/800/400'
  },
  {
    id: '2',
    title: 'The Future of AI in Software Engineering',
    excerpt: 'How LLMs are changing the way we write, debug, and deploy code.',
    date: 'Oct 20, 2024',
    readTime: '8 min read',
    image: 'https://picsum.photos/seed/ai/800/400'
  }
];

export default function Blog() {
  const [posts, setPosts] = useState<any[]>(MOCK_POSTS);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await getBlogPosts();
      if (data.length > 0) {
        setPosts(data.map(p => ({
          ...p,
          date: new Date(p.createdAt).toLocaleDateString(),
          readTime: '5 min read' // Mock read time
        })));
      }
    };
    fetchPosts();
  }, []);

  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Latest Insights</h2>
            <p className="text-muted-foreground">Thoughts on technology, design, and engineering.</p>
          </div>
          <Button variant="outline" className="hidden md:flex gap-2">
            Visit Blog <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border border-border bg-card hover:bg-secondary/50 transition-all cursor-pointer rounded-2xl">
                <div className="aspect-[2/1] overflow-hidden border-b border-border">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4 text-[0.7rem] text-primary font-mono uppercase tracking-wider mb-3">
                    <span className="flex items-center gap-1">
                      {post.date}
                    </span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" className="p-0 h-auto text-primary gap-2">
                    Read More <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
