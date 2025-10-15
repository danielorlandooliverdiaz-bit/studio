
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AuthGate } from "@/components/layout/auth-gate";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { useToast } from "@/hooks/use-toast";
import { Terminal } from "lucide-react";
import { FirebaseProvider } from "@/firebase/client-provider";

export type UserRole = "admin" | "guest";
const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes
const MAX_SESSION_DURATION = 20 * 60 * 1000; // 20 minutes

interface AppContextType {
  userRole: UserRole | null;
  isAuthenticated: boolean;
  logout: () => void;
  sessionEndTime: number;
  extendSession: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

const hackingMessages = [
  "Running IP trace...",
  "Scanning open ports...",
  "Bypassing firewall...",
  "Accessing root directory...",
  "Initiating reverse shell...",
  "Decrypting file system...",
];

export function AppGate({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [sessionEndTime, setSessionEndTime] = useState<number>(0);
  const { toast } = useToast();

  const isAuthenticated = userRole !== null;

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem('kerkt-authenticated');
      sessionStorage.removeItem('kerkt-role');
      sessionStorage.removeItem('kerkt-session-end');
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    }
    setUserRole(null);
    setSessionEndTime(0);
  }, []);

  const handleAuthenticated = (role: UserRole) => {
    const endTime = Date.now() + SESSION_DURATION;
    try {
      sessionStorage.setItem('kerkt-authenticated', 'true');
      sessionStorage.setItem('kerkt-role', role);
      sessionStorage.setItem('kerkt-session-end', endTime.toString());
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    }
    setUserRole(role);
    setSessionEndTime(endTime);
  };
  
  const extendSession = () => {
    setSessionEndTime(prev => {
      const newTime = Math.min(prev + SESSION_DURATION, Date.now() + MAX_SESSION_DURATION);
      try {
        sessionStorage.setItem('kerkt-session-end', newTime.toString());
      } catch (e) {
        console.error("Could not access sessionStorage:", e);
      }
      return newTime;
    });
  };

  useEffect(() => {
    try {
      const storedAuth = sessionStorage.getItem('kerkt-authenticated') === 'true';
      const storedRole = sessionStorage.getItem('kerkt-role') as UserRole;
      const storedEndTime = parseInt(sessionStorage.getItem('kerkt-session-end') || '0', 10);

      if (storedAuth && storedRole && storedEndTime > Date.now()) {
        setUserRole(storedRole);
        setSessionEndTime(storedEndTime);
        console.log("Session restored for:", storedRole);
      } else {
        logout();
      }
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    }
  }, [logout]);
  
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      if (Date.now() > sessionEndTime) {
        logout();
        toast({
          variant: "destructive",
          title: "Session Expired",
          description: "Please log in again to continue.",
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isAuthenticated, sessionEndTime, logout, toast]);
  
  useEffect(() => {
    if (!isAuthenticated) return;

    let hackTimeoutId: NodeJS.Timeout;

    const showRandomHack = () => {
      const randomIndex = Math.floor(Math.random() * hackingMessages.length);
      toast({
          title: (
            <div className="flex items-center gap-2">
              <Terminal className="h-5 w-5 text-destructive" />
              <span className="font-mono text-destructive">REVERSE HACK IN PROGRESS...</span>
            </div>
          ),
          description: <span className="font-mono text-destructive/80">> {hackingMessages[randomIndex]}</span>,
          duration: 5000,
      });

      const nextHackTime = (Math.random() * (90 - 30) + 30) * 1000;
      hackTimeoutId = setTimeout(showRandomHack, nextHackTime);
    }

    const initialDelay = (Math.random() * (60 - 20) + 20) * 1000;
    hackTimeoutId = setTimeout(showRandomHack, initialDelay);

    return () => clearTimeout(hackTimeoutId);
  }, [isAuthenticated, toast]);

  const contextValue = {
    userRole,
    isAuthenticated,
    logout,
    sessionEndTime,
    extendSession,
  };

  return (
    <AppContext.Provider value={contextValue}>
       <FirebaseProvider>
        {!isAuthenticated ? (
          <AuthGate onAuthenticated={handleAuthenticated} />
        ) : (
          <div className="relative flex min-h-screen flex-col bg-grid-white/[0.05]">
            <div className="scanlines" />
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
        )}
      </FirebaseProvider>
    </AppContext.Provider>
  );
}
