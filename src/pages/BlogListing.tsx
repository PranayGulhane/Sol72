import { AppLayout } from "@/components/layout/AppLayout";
import { Link } from "wouter";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { Loader2, ArrowRight } from "lucide-react";

export default function BlogListing() {
  const { data: posts, isLoading, error } = useListBlogPosts();

  return (
    <AppLayout>
      <section className="pt-20 pb-16 border-b border-border/50 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">Engineering Insights</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Thoughts, tutorials, and perspectives from the TechForge engineering team.
          </p>
        </div>
      </section>

      <section className="py-20 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center py-20 text-destructive">Failed to load posts.</div>
          ) : !posts || posts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No posts published yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <Card className="h-full border border-border/50 hover:border-primary/50 hover:shadow-lg transition-all overflow-hidden flex flex-col group cursor-pointer bg-card">
                    {post.coverImage ? (
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-border/50">
                        <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="aspect-[16/9] w-full bg-secondary flex items-center justify-center border-b border-border/50">
                        <span className="font-display font-bold text-2xl text-muted-foreground/30">TechForge</span>
                      </div>
                    )}
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
                        <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium">
                          {post.category || "Engineering"}
                        </span>
                        <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                        {post.excerpt || post.content.substring(0, 150) + "..."}
                      </p>
                      <div className="text-primary text-sm font-medium flex items-center">
                        Read Article <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </AppLayout>
  );
}
