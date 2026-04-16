import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, Phone, MapPin, Github, Linkedin, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

import { submitInquiry } from '@/src/services/firestore';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitInquiry(formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Get In Touch</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind or just want to say hi? Feel free to reach out!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <p className="text-muted-foreground">michael72qadeer@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Location</h3>
                  <p className="text-muted-foreground">Remote / Global</p>
                </div>
              </div>

              <div className="pt-8 border-t">
                <h3 className="font-bold mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Github className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="border border-border bg-card shadow-2xl shadow-primary/5 rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[0.7rem] uppercase tracking-widest font-bold text-muted-foreground">Name</label>
                      <Input 
                        name="name"
                        placeholder="John Doe" 
                        className="bg-background/50 border-border focus:border-primary/50 transition-colors"
                        value={formData.name}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[0.7rem] uppercase tracking-widest font-bold text-muted-foreground">Email</label>
                      <Input 
                        name="email"
                        type="email" 
                        placeholder="john@example.com" 
                        className="bg-background/50 border-border focus:border-primary/50 transition-colors"
                        value={formData.email}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.7rem] uppercase tracking-widest font-bold text-muted-foreground">Subject</label>
                    <Input 
                      name="subject"
                      placeholder="Project Inquiry" 
                      className="bg-background/50 border-border focus:border-primary/50 transition-colors"
                      value={formData.subject}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.7rem] uppercase tracking-widest font-bold text-muted-foreground">Message</label>
                    <Textarea 
                      name="message"
                      placeholder="Tell me about your project..." 
                      className="min-h-[150px] bg-background/50 border-border focus:border-primary/50 transition-colors" 
                      value={formData.message}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2 h-12 font-bold uppercase tracking-widest text-xs" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
