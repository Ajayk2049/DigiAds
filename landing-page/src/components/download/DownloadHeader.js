'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Monitor } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

export default function DownloadHeader({ userPortalUrl }) {
  return (
    <header className="h-16 bg-background px-6 border-b border-border/40 flex items-center justify-between z-30 shrink-0 sticky top-0">
      <div className="w-full max-w-[1700px] mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-10">
          <a href="/" className="flex items-center space-x-3 group">
            <Image
              src="/final-logo.jpg"
              alt="DigiAds Logo"
              width={44}
              height={40}
              className="h-10 w-auto object-contain rounded-input shrink-0 group-hover:scale-105 transition-transform"
            />
            <span className="font-outfit text-xl font-bold tracking-tight text-foreground leading-none brandLogo">
              Digi<span className="text-accent">Ads</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center space-x-8 text-sm font-semibold text-muted-foreground">
            <a href="/#features" className="hover:text-foreground transition-colors hover:text-accent">Features</a>
            <a href="/#demo" className="hover:text-foreground transition-colors hover:text-accent">Device Demo</a>
            <a href="/locations" className="hover:text-foreground transition-colors hover:text-accent">Locations</a>
            <a href="/#how-it-works" className="hover:text-foreground transition-colors hover:text-accent">How It Works</a>
            <a href="/#guides" className="hover:text-foreground transition-colors hover:text-accent">User Guide</a>
            <a href="/#faq" className="hover:text-foreground transition-colors hover:text-accent">FAQ</a>
            <a href="/#about" className="hover:text-foreground transition-colors hover:text-accent">About</a>
          </nav>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href={`${userPortalUrl}/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-card border border-border bg-card text-foreground hover:bg-muted transition-colors"
          >
            Sign In
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
