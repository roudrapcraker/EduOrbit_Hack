"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Mail, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  const { setRole } = useApp();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher'>('student');

  const handleRegister = async () => {
    if (!auth || !db) return;
    if (!email || !password || !displayName) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill in all fields.",
      });
      return;
    }

    setLoading(true);
    try {
      // 1. Create User in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Update Auth Profile
      await updateProfile(user, { displayName });

      // 3. Create User Profile in Firestore
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: displayName,
        role: selectedRole,
        createdAt: serverTimestamp(),
      });

      setRole(selectedRole);
      toast({
        title: "Account Created",
        description: `Welcome to EduOrbit, ${displayName}!`,
      });
      
      router.push(`/dashboard/${selectedRole}`);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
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
            <CardTitle className="text-3xl font-headline font-bold">Create Account</CardTitle>
            <CardDescription className="text-base">Join the EduOrbit learning ecosystem.</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">I am a...</label>
                <Tabs 
                  value={selectedRole} 
                  onValueChange={(val) => setSelectedRole(val as 'student' | 'teacher')} 
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2 rounded-full h-12 p-1 bg-muted/50 backdrop-blur-sm">
                    <TabsTrigger value="student" className="rounded-full data-[state=active]:shadow-lg">Student</TabsTrigger>
                    <TabsTrigger value="teacher" className="rounded-full data-[state=active]:shadow-lg">Teacher</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <Input 
                placeholder="Full Name" 
                className="h-14 rounded-2xl bg-white/50 border-2"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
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
                className="w-full h-14 rounded-2xl text-lg font-bold shadow-2xl shadow-primary/30 transform transition hover:scale-[1.02] mt-4" 
                onClick={handleRegister}
                disabled={loading}
              >
                <UserPlus className="w-5 h-5 mr-2" />
                {loading ? "Creating Account..." : "Sign Up"}
              </Button>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 p-8 text-center border-t border-muted-foreground/10">
            <p className="text-sm text-muted-foreground w-full">
              Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Login here</Link>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
