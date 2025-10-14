import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // A simple auth guard placeholder. In a real app, use NextAuth, Clerk, or Firebase Auth.
  const isAuthenticated = true; 

  if (!isAuthenticated) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <p>Access Denied. Please log in.</p>
        </div>
    )
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AdminSidebar />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </SidebarProvider>
  );
}
