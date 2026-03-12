import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { useListAllBlogPosts, useCreateBlogPost, useUpdateBlogPost, useDeleteBlogPost } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Loader2, Plus, Edit2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BlogAdmin() {
  const { data: posts, isLoading } = useListAllBlogPosts();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const createMutation = useCreateBlogPost({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/blog/admin"] });
        setCreateOpen(false);
        toast({ title: "Post created" });
      }
    }
  });
  
  const updateMutation = useUpdateBlogPost({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/blog/admin"] });
        setEditOpen(false);
        toast({ title: "Post updated" });
      }
    }
  });

  const deleteMutation = useDeleteBlogPost({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/blog/admin"] });
        toast({ title: "Post deleted" });
      }
    }
  });

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);

  // Form states
  const [cForm, setCForm] = useState({ title: "", slug: "", category: "", content: "", published: false });
  const [eForm, setEForm] = useState({ id: 0, title: "", slug: "", category: "", content: "", published: false });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ data: cForm });
  };

  const openEdit = (post: any) => {
    setEditingPost(post);
    setEForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      category: post.category || "",
      content: post.content,
      published: post.published
    });
    setEditOpen(true);
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const { id, ...updates } = eForm;
    updateMutation.mutate({ id, data: updates });
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-display font-bold">Blog Management</h1>
          
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90"><Plus className="w-4 h-4 mr-2"/> New Post</Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl bg-card border-border">
              <DialogHeader>
                <DialogTitle>Create New Blog Post</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input required value={cForm.title} onChange={e => setCForm({...cForm, title: e.target.value})} className="bg-background"/>
                  </div>
                  <div className="space-y-2">
                    <Label>Slug (URL)</Label>
                    <Input required value={cForm.slug} onChange={e => setCForm({...cForm, slug: e.target.value})} className="bg-background"/>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={cForm.category} onChange={e => setCForm({...cForm, category: e.target.value})} className="bg-background"/>
                </div>
                <div className="space-y-2">
                  <Label>Content (Markdown support)</Label>
                  <Textarea required rows={10} value={cForm.content} onChange={e => setCForm({...cForm, content: e.target.value})} className="bg-background font-mono text-sm"/>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={cForm.published} onCheckedChange={c => setCForm({...cForm, published: c})} />
                  <Label>Published</Label>
                </div>
                <Button type="submit" className="w-full" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Saving..." : "Create Post"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        
        <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
          {isLoading ? (
            <div className="flex justify-center p-12"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
          ) : !posts?.length ? (
            <div className="text-center p-12 text-muted-foreground">No blog posts found.</div>
          ) : (
            <Table>
              <TableHeader className="bg-secondary/50">
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {posts.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.title}</TableCell>
                    <TableCell>
                      {p.published ? (
                        <Badge className="bg-emerald-500/20 text-emerald-500 border-none hover:bg-emerald-500/20">Published</Badge>
                      ) : (
                        <Badge variant="secondary">Draft</Badge>
                      )}
                    </TableCell>
                    <TableCell>{p.category || "-"}</TableCell>
                    <TableCell className="whitespace-nowrap">{format(new Date(p.createdAt), 'MMM d, yyyy')}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(p)}>
                          <Edit2 className="w-4 h-4 text-blue-400" />
                        </Button>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          onClick={() => {
                            if(confirm("Are you sure you want to delete this post?")) {
                              deleteMutation.mutate({ id: p.id });
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Edit Dialog */}
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent className="max-w-3xl bg-card border-border">
            <DialogHeader>
              <DialogTitle>Edit Blog Post</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleEdit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input required value={eForm.title} onChange={e => setEForm({...eForm, title: e.target.value})} className="bg-background"/>
                </div>
                <div className="space-y-2">
                  <Label>Slug (URL)</Label>
                  <Input required value={eForm.slug} onChange={e => setEForm({...eForm, slug: e.target.value})} className="bg-background"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input value={eForm.category} onChange={e => setEForm({...eForm, category: e.target.value})} className="bg-background"/>
              </div>
              <div className="space-y-2">
                <Label>Content (Markdown support)</Label>
                <Textarea required rows={10} value={eForm.content} onChange={e => setEForm({...eForm, content: e.target.value})} className="bg-background font-mono text-sm"/>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={eForm.published} onCheckedChange={c => setEForm({...eForm, published: c})} />
                <Label>Published</Label>
              </div>
              <Button type="submit" className="w-full" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Saving..." : "Update Post"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>

      </div>
    </AdminLayout>
  );
}
