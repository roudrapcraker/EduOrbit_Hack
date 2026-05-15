
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Github, Mail } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { setRole } = useApp();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = async (role: 'student' | 'teacher' | 'admin') => {
    if (!auth) return;
    setLoading(true);
    const toastId = toast.loading(`Logging in as ${role}...`);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setRole(role);
      toast.success(`Welcome back!`, { id: toastId });
      
      // Small delay for UX
      setTimeout(() => {
        router.push(`/dashboard/${role}`);
      }, 500);
      
    } catch (error: any) {
      setLoading(false);
      toast.error(error.message || "Login Failed", { id: toastId });
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setLoading(true);
    const toastId = toast.loading("Connecting to Google...");
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setRole('student'); // Default for social login
      toast.success("Social login successful!", { id: toastId });
      
      setTimeout(() => {
        router.push('/dashboard/student');
      }, 500);
      
    } catch (error: any) {
      setLoading(false);
      toast.error(error.message || "Social Login Failed", { id: toastId });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[100px] animate-pulse" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-8 flex items-center gap-3 z-10"
      >
        <div className="bg-primary p-3 rounded-2xl shadow-xl shadow-primary/20 transform rotate-12">
          <BookOpen className="text-white w-8 h-8" />
        </div>
        <span className="text-4xl font-bold font-headline text-primary tracking-tight">EduOrbit <span className="text-accent">AI</span></span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md z-10"
      >
        <Card className="shadow-2xl border-none rounded-[40px] glass overflow-hidden">
          <CardHeader className="text-center pt-10 px-8">
            <CardTitle className="text-3xl font-headline font-bold">Welcome Back</CardTitle>
            <CardDescription className="text-base">Login to your EduOrbit ecosystem.</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <Tabs defaultValue="student" className="w-full mb-6">
              <TabsList className="grid w-full grid-cols-3 rounded-full h-12 p-1 bg-muted/50 backdrop-blur-sm">
                <TabsTrigger value="student" className="rounded-full data-[state=active]:shadow-lg">Student</TabsTrigger>
                <TabsTrigger value="teacher" className="rounded-full data-[state=active]:shadow-lg">Teacher</TabsTrigger>
                <TabsTrigger value="admin" className="rounded-full data-[state=active]:shadow-lg">Admin</TabsTrigger>
              </TabsList>
              
              <TabsContent value="student">
                <div className="space-y-4 pt-4">
                  <Input 
                    placeholder="Email Address" 
                    type="email" 
                    className="h-14 rounded-2xl bg-white/50 border-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input 
                    placeholder="Password" 
                    type="password" 
                    className="h-14 rounded-2xl bg-white/50 border-2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button 
                    className="w-full h-14 rounded-2xl text-lg font-bold shadow-2xl shadow-primary/30 transform transition hover:scale-[1.02]" 
                    onClick={() => handleEmailLogin('student')}
                    disabled={loading}
                  >
                    {loading ? "Authenticating..." : "Login as Student"}
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="teacher">
                 <div className="space-y-4 pt-4">
                  <Input 
                    placeholder="Staff Email" 
                    type="email" 
                    className="h-14 rounded-2xl bg-white/50 border-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input 
                    placeholder="Password" 
                    type="password" 
                    className="h-14 rounded-2xl bg-white/50 border-2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button 
                    className="w-full h-14 rounded-2xl text-lg font-bold shadow-2xl shadow-accent/30 bg-accent hover:bg-accent/90 transform transition hover:scale-[1.02]" 
                    onClick={() => handleEmailLogin('teacher')}
                    disabled={loading}
                  >
                    {loading ? "Verifying..." : "Login as Teacher"}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="admin">
                 <div className="space-y-4 pt-4">
                  <Input 
                    placeholder="Admin Email" 
                    type="email" 
                    className="h-14 rounded-2xl bg-white/50 border-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input 
                    placeholder="Security Token" 
                    type="password" 
                    className="h-14 rounded-2xl bg-white/50 border-2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button 
                    className="w-full h-14 rounded-2xl text-lg font-bold shadow-2xl shadow-slate-900/30 bg-slate-900 hover:bg-slate-800 transform transition hover:scale-[1.02]" 
                    onClick={() => handleEmailLogin('admin')}
                    disabled={loading}
                  >
                    {loading ? "Entering Vault..." : "Access Control"}
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted-foreground/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-transparent px-2 text-muted-foreground font-bold">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="h-14 rounded-2xl flex items-center gap-2 border-2 hover:bg-white/50 backdrop-blur-sm"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <Mail className="w-5 h-5" /> Google
              </Button>
              <Button variant="outline" className="h-14 rounded-2xl flex items-center gap-2 border-2 hover:bg-white/50 backdrop-blur-sm" disabled>
                <Github className="w-5 h-5" /> Github
              </Button>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 p-8 text-center border-t border-muted-foreground/10">
            <p className="text-sm text-muted-foreground w-full">
              Don't have an account? <Link href="/register" className="text-primary font-bold hover:underline">Sign up for EduOrbit</Link>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
