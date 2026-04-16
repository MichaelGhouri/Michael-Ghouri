import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/src/lib/firebase';
import { checkIsAdmin } from '@/src/services/firestore';
import { LayoutDashboard, FileText, Briefcase, Settings, LogOut, Plus, Edit, Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PROJECTS, EXPERIENCES } from '@/src/constants/data';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('projects');
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const adminStatus = await checkIsAdmin(user.uid);
        setIsAdmin(adminStatus);
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">You do not have administrative privileges.</p>
        <Button onClick={handleLogout}>Sign Out</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your portfolio content and settings.</p>
          </div>
          <Button variant="outline" className="gap-2" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <Card className="lg:col-span-1 h-fit">
            <CardContent className="p-4 space-y-2">
              <Button 
                variant={activeTab === 'overview' ? 'default' : 'ghost'} 
                className="w-full justify-start gap-2"
                onClick={() => setActiveTab('overview')}
              >
                <LayoutDashboard className="w-4 h-4" /> Overview
              </Button>
              <Button 
                variant={activeTab === 'projects' ? 'default' : 'ghost'} 
                className="w-full justify-start gap-2"
                onClick={() => setActiveTab('projects')}
              >
                <Briefcase className="w-4 h-4" /> Projects
              </Button>
              <Button 
                variant={activeTab === 'blog' ? 'default' : 'ghost'} 
                className="w-full justify-start gap-2"
                onClick={() => setActiveTab('blog')}
              >
                <FileText className="w-4 h-4" /> Blog Posts
              </Button>
              <Button 
                variant={activeTab === 'settings' ? 'default' : 'ghost'} 
                className="w-full justify-start gap-2"
                onClick={() => setActiveTab('settings')}
              >
                <Settings className="w-4 h-4" /> Settings
              </Button>
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {activeTab === 'projects' && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Projects</CardTitle>
                  <Button size="sm" className="gap-2">
                    <Plus className="w-4 h-4" /> Add Project
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {PROJECTS.map(project => (
                      <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <img src={project.image} alt="" className="w-12 h-12 rounded object-cover" referrerPolicy="no-referrer" />
                          <div>
                            <p className="font-bold">{project.title}</p>
                            <p className="text-sm text-muted-foreground">{project.tags.join(', ')}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="icon" variant="ghost"><Edit className="w-4 h-4" /></Button>
                          <Button size="icon" variant="ghost" className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Projects</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{PROJECTS.length}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Blog Posts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">12</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Contact Inquiries</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">5</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
