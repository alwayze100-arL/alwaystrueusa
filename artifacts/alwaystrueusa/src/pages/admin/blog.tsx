import { AdminLayout } from "@/components/admin-layout";
import { useListBlogPosts, useUpdateBlogPost, useDeleteBlogPost, getListBlogPostsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle, XCircle, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function AdminBlog() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: posts = [], isLoading } = useListBlogPosts(
    { category: "all" },
    { query: { queryKey: getListBlogPostsQueryKey({ category: "all" }) } }
  );

  const updatePost = useUpdateBlogPost();
  const deletePost = useDeleteBlogPost();

  const handleStatusChange = (id: number, status: "approved" | "rejected") => {
    updatePost.mutate({ id, data: { status } }, {
      onSuccess: () => {
        toast({ title: `Post ${status}` });
        queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey({ category: "all" }) });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      deletePost.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Post deleted" });
          queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey({ category: "all" }) });
        }
      });
    }
  };

  const pendingPosts = posts.filter(p => p.status === "pending");
  const otherPosts = posts.filter(p => p.status !== "pending");

  return (
    <AdminLayout>
      <Tabs defaultValue="pending">
        <TabsList className="mb-6">
          <TabsTrigger value="pending">
            Pending Moderation
            {pendingPosts.length > 0 && (
              <Badge variant="secondary" className="ml-2 bg-destructive text-white hover:bg-destructive">{pendingPosts.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="all">All Posts</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          {isLoading ? (
            <p>Loading...</p>
          ) : pendingPosts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                No pending posts to moderate.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingPosts.map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  onApprove={() => handleStatusChange(post.id, "approved")}
                  onReject={() => handleStatusChange(post.id, "rejected")}
                  onDelete={() => handleDelete(post.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="all">
          {isLoading ? (
            <p>Loading...</p>
          ) : otherPosts.length === 0 ? (
             <Card>
               <CardContent className="py-12 text-center text-muted-foreground">
                 No posts found.
               </CardContent>
             </Card>
          ) : (
            <div className="space-y-4">
              {otherPosts.map(post => (
                <PostCard 
                  key={post.id} 
                  post={post}
                  onApprove={post.status !== "approved" ? () => handleStatusChange(post.id, "approved") : undefined}
                  onReject={post.status !== "rejected" ? () => handleStatusChange(post.id, "rejected") : undefined}
                  onDelete={() => handleDelete(post.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}

function PostCard({ post, onApprove, onReject, onDelete }: any) {
  return (
    <Card>
      <CardHeader className="pb-3 border-b">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-serif text-primary mb-1">{post.title}</CardTitle>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{post.authorName}</span>
              {post.authorEmail && <span>{post.authorEmail}</span>}
              <span className="uppercase text-xs tracking-wider text-secondary">{post.category}</span>
              <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
              <Badge variant={post.status === "approved" ? "default" : post.status === "rejected" ? "destructive" : "secondary"}>
                {post.status}
              </Badge>
            </div>
          </div>
          <div className="flex gap-2">
            {onApprove && (
              <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50" onClick={onApprove}>
                <CheckCircle className="h-4 w-4 mr-1" /> Approve
              </Button>
            )}
            {onReject && (
              <Button size="sm" variant="outline" className="text-orange-600 hover:text-orange-700 hover:bg-orange-50" onClick={onReject}>
                <XCircle className="h-4 w-4 mr-1" /> Reject
              </Button>
            )}
            <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <p className="whitespace-pre-wrap">{post.content}</p>
      </CardContent>
    </Card>
  );
}
