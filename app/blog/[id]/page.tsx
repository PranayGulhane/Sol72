import BlogDetailPage from "@/components/pages/BlogDetailPage";

export default function Page({ params }: { params: { id: string } }) {
  return <BlogDetailPage id={params.id} />;
}
