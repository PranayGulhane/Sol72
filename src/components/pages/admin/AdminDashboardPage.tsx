"use client";
import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Users, FileText, MessageSquare, Settings, LayoutDashboard, Loader2 } from "lucide-react";

type Stats = { totalContacts: number; totalQuotes: number; totalLeads: number; publishedBlogPosts: number };

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then(r => r.json())
      .then(data => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-full py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  const statCards = [
    { title: "Total Contacts", value: stats?.totalContacts || 0, icon: <Users className="w-6 h-6 text-blue-500" />, bg: "bg-blue-500/10" },
    { title: "Quote Requests", value: stats?.totalQuotes || 0, icon: <Settings className="w-6 h-6 text-indigo-500" />, bg: "bg-indigo-500/10" },
    { title: "Chatbot Leads", value: stats?.totalLeads || 0, icon: <MessageSquare className="w-6 h-6 text-cyan-500" />, bg: "bg-cyan-500/10" },
    { title: "Published Posts", value: stats?.publishedBlogPosts || 0, icon: <FileText className="w-6 h-6 text-emerald-500" />, bg: "bg-emerald-500/10" },
  ];

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-display font-bold mb-8">Dashboard Overview</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, i) => (
            <Card key={i} className="border-border/50 bg-card">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-border/50 bg-card p-8 text-center border-dashed">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <LayoutDashboard className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-medium mb-2">Welcome to Solution72 Admin</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Use the sidebar to manage your incoming leads, quotes, and content. The site is live and capturing data.
          </p>
        </Card>
      </div>
    </AdminLayout>
  );
}
