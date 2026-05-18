"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Github, Twitter, Linkedin, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { language } = useApp();
  const t = translations[language];

  const quickLinks = [
    { name: t.academic, path: '/academic' },
    { name: t.admission, path: '/admission' },
    { name: t.govjobs, path: '/gov-jobs' },
    { name: t.skills, path: '/skills' },
    { name: t.examHub, path: '/exam-hub' },
  ];

  const resourceLinks = [
    { name: t.linkBlog, path: '#' },
    { name: t.linkCommunity, path: '#' },
    { name: t.linkHelp, path: '#' },
    { name: t.linkPartners, path: '#' },
    { name: t.footerPrivacy, path: '#' },
  ];

  return (
    <footer className="bg-muted/30 border-t pt-24 pb-12 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold font-headline text-primary">EduOrbit AI</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {t.footerDesc}
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center shadow-md hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold font-headline text-lg mb-6">{t.footerQuickLinks}</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-headline text-lg mb-6">{t.footerResources}</h4>
            <ul className="space-y-4">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold font-headline text-lg mb-6">{t.footerContact}</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>{t.footerAddress}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span>+880 1234-567890</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span>support@eduorbit.ai</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} EduOrbit AI. {t.footerRights}</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary transition-colors">{t.footerTerms}</Link>
            <Link href="#" className="hover:text-primary transition-colors">{t.footerCookie}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}