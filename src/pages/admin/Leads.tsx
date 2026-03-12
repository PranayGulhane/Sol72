import { AdminLayout } from "./AdminLayout";
import { useListLeads } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { Loader2, Bot } from "lucide-react";

export default function Leads() {
  const { data: leads, isLoading } = useListLeads();

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-primary/10 p-2 rounded-lg"><Bot className="w-6 h-6 text-primary" /></div>
          <h1 className="text-3xl font-display font-bold">Chatbot Captured Leads</h1>
        </div>
        
        <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
          {isLoading ? (
            <div className="flex justify-center p-12"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
          ) : !leads?.length ? (
            <div className="text-center p-12 text-muted-foreground">No leads captured from chatbot yet.</div>
          ) : (
            <Table>
              <TableHeader className="bg-secondary/50">
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Interest</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="whitespace-nowrap">{format(new Date(l.createdAt), 'MMM d, yyyy')}</TableCell>
                    <TableCell className="font-medium">{l.name}</TableCell>
                    <TableCell>{l.email}</TableCell>
                    <TableCell>{l.company || "-"}</TableCell>
                    <TableCell>{l.service || "-"}</TableCell>
                    <TableCell className="max-w-xs truncate" title={l.projectDescription || ""}>{l.projectDescription || "-"}</TableCell>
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
