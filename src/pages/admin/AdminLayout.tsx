import { useState, useEffect, ReactNode } from "react";
import { AdminLogin } from "./AdminLogin";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, FileText, Settings, LogOut, Code2, MessageSquare } from "lucide-react";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem("admin_auth") === "true");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    setIsAuthenticated(false);
  };

  if (isAuthenticated === null) return null;
  if (!isAuthenticated) return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;

  const nav = [
    { href: "/admin", icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard" },
    { href: "/admin/contacts", icon: <Users className="w-5 h-5" />, label: "Contacts" },
    { href: "/admin/quotes", icon: <Settings className="w-5 h-5" />, label: "Quotes" },
    { href: "/admin/leads", icon: <MessageSquare className="w-5 h-5" />, label: "Chat Leads" },
    { href: "/admin/blog", icon: <FileText className="w-5 h-5" />, label: "Blog Posts" },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col shrink-0">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Code2 className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-lg">TechForge Admin</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {nav.map((item) => {
            const active = location === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  active ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <header className="h-16 bg-card border-b border-border flex items-center px-8 shrink-0">
          <h2 className="text-lg font-medium">Admin Portal</h2>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
