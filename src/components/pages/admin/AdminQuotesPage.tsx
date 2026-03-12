"use client";
import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

type Quote = { id: number; name: string; email: string; company: string | null; projectType: string; budget: string | null; timeline: string | null; description: string; createdAt: string };

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/quotes")
      .then(r => r.json())
      .then(data => { setQuotes(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-display font-bold mb-8">Quote Requests</h1>
        <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
          {loading ? (
            <div className="flex justify-center p-12"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
          ) : !quotes.length ? (
            <div className="text-center p-12 text-muted-foreground">No quote requests found.</div>
          ) : (
            <Table>
              <TableHeader className="bg-secondary/50">
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {quotes.map((q) => (
                  <TableRow key={q.id}>
                    <TableCell className="whitespace-nowrap">{format(new Date(q.createdAt), 'MMM d, yyyy')}</TableCell>
                    <TableCell>
                      <div className="font-medium">{q.name}</div>
                      <div className="text-xs text-muted-foreground">{q.email}</div>
                      <div className="text-xs text-muted-foreground">{q.company}</div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{q.projectType}</Badge></TableCell>
                    <TableCell>{q.budget || "-"}</TableCell>
                    <TableCell>{q.timeline || "-"}</TableCell>
                    <TableCell className="max-w-xs truncate" title={q.description}>{q.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
