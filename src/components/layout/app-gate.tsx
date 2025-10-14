"use client";

import React from "react";
import { AuthGate } from "@/components/layout/auth-gate";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export function AppGate({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  return (
    <>
      {!isAuthenticated ? (
        <AuthGate onAuthenticated={setIsAuthenticated} />
      ) : (
        <div className="relative flex min-h-screen flex-col bg-grid-white/[0.05]">
          <div className="scanlines" />
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
      )}
    </>
  );
}
