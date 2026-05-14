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

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [loading, setLoading] = useState(false);

  const handleLogin = (role: 'student' | 'teacher' | 'admin') => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      login(role);
      router.push(`/dashboard/${role}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="mb-8 flex items-center gap-2">
        <div className="bg-primary p-2 rounded-xl">
          <BookOpen className="text-white w-8 h-8" />
        </div>
        <span className="text-3xl font-bold font-headline text-primary">LuminaPrep AI</span>
      </div>

      <Card className="w-full max-w-md shadow-2xl border-none rounded-[32px] overflow-hidden">
        <CardHeader className="text-center pt-10 px-8">
          <CardTitle className="text-3xl font-headline">Welcome Back</CardTitle>
          <CardDescription className="text-base">Login to access your personalized educational path.</CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <Tabs defaultValue="student" className="w-full mb-6">
            <TabsList className="grid w-full grid-cols-3 rounded-full h-12 p-1">
              <TabsTrigger value="student" className="rounded-full">Student</TabsTrigger>
              <TabsTrigger value="teacher" className="rounded-full">Teacher</TabsTrigger>
              <TabsTrigger value="admin" className="rounded-full">Admin</TabsTrigger>
            </TabsList>
            
            <TabsContent value="student">
              <div className="space-y-4 pt-4">
                <Input placeholder="Email Address" type="email" className="h-12 rounded-xl" />
                <Input placeholder="Password" type="password" className="h-12 rounded-xl" />
                <Button 
                  className="w-full h-12 rounded-xl text-lg font-semibold shadow-lg" 
                  onClick={() => handleLogin('student')}
                  disabled={loading}
                >
                  {loading ? "Authenticating..." : "Login as Student"}
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="teacher">
               <div className="space-y-4 pt-4">
                <Input placeholder="Staff Email" type="email" className="h-12 rounded-xl" />
                <Input placeholder="Password" type="password" className="h-12 rounded-xl" />
                <Button 
                  className="w-full h-12 rounded-xl text-lg font-semibold shadow-lg bg-accent hover:bg-accent/90" 
                  onClick={() => handleLogin('teacher')}
                  disabled={loading}
                >
                  {loading ? "Verifying Credentials..." : "Login as Teacher"}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="admin">
               <div className="space-y-4 pt-4">
                <Input placeholder="Admin Identity" type="text" className="h-12 rounded-xl" />
                <Input placeholder="Security Token" type="password" className="h-12 rounded-xl" />
                <Button 
                  className="w-full h-12 rounded-xl text-lg font-semibold shadow-lg bg-slate-900 hover:bg-slate-800" 
                  onClick={() => handleLogin('admin')}
                  disabled={loading}
                >
                  {loading ? "Entering Admin Vault..." : "Access Control"}
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-12 rounded-xl flex items-center gap-2">
              <Mail className="w-4 h-4" /> Google
            </Button>
            <Button variant="outline" className="h-12 rounded-xl flex items-center gap-2">
              <Github className="w-4 h-4" /> Github
            </Button>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/50 p-6 text-center border-t">
          <p className="text-sm text-muted-foreground w-full">
            Don't have an account? <Link href="/register" className="text-primary font-semibold hover:underline">Sign up now</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}