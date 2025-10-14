"use client";

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Terminal, Unlock } from 'lucide-react';
import { cn } from '@/lib/utils';

const CORRECT_PASSWORD = 'ihmgok6p';

interface AuthGateProps {
  onAuthenticated: (isAuthenticated: boolean) => void;
}

export function AuthGate({ onAuthenticated }: AuthGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    try {
      const isAuthenticated = sessionStorage.getItem('kerkt-authenticated') === 'true';
      if (isAuthenticated) {
        onAuthenticated(true);
      }
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    } finally {
        // Use a timeout to make the loading feel deliberate
        setTimeout(() => setIsLoading(false), 500);
    }
  }, [onAuthenticated]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setError('');
      setIsLoading(true);
      try {
        sessionStorage.setItem('kerkt-authenticated', 'true');
      } catch (e) {
        console.error("Could not access sessionStorage:", e);
      }
      setTimeout(() => onAuthenticated(true), 500);
    } else {
      setError('// Access Denied //');
      setPassword('');
    }
  };

  useEffect(() => {
    if (!isLoading) {
      // Start fade-in animation for the form
      const timer = setTimeout(() => setShowContent(true), 50);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);


  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background">
       <div className="scanlines" />
       <div className="absolute inset-0 bg-grid-white/[0.05]" />
      
       <div 
        className={cn(
          "w-full max-w-sm p-8 space-y-6 border border-primary/20 bg-background/80 shadow-2xl shadow-primary/10 transition-opacity duration-1000",
          showContent ? "opacity-100" : "opacity-0"
        )}
      >
        {isLoading ? (
             <div className="flex flex-col items-center justify-center space-y-4 text-primary">
                <div className="loader ease-linear rounded-full border-4 border-t-4 border-primary/20 h-12 w-12 mb-4 animate-spin border-t-primary"></div>
                <p className="font-mono text-glow animate-pulse">Establishing connection...</p>
             </div>
        ) : (
            <>
                <div className="text-center">
                    <h1 className="font-headline text-2xl text-primary text-glow flex items-center justify-center gap-2">
                        <Terminal />
                        <span>Authentication Required</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-sm">&gt; Enter access key to proceed</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="[ ACCESS_KEY ]"
                        className="text-center font-mono tracking-widest text-primary"
                        autoFocus
                    />
                    <Button type="submit" className="w-full font-headline" size="lg">
                        <Unlock className="mr-2 h-4 w-4" />
                        Authorize
                    </Button>
                </form>

                {error && (
                    <p className="text-center font-mono text-destructive text-sm animate-pulse">{error}</p>
                )}
            </>
        )}
      </div>
    </div>
  );
}
