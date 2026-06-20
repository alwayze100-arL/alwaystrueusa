import { MainLayout } from "@/components/layout";
import { useListBlogPosts, useCreateBlogPost, getListBlogPostsQueryKey, BlogPostCategory } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { format } from "date-fns";
import { MessageSquare, Plus } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryClient } from "@tanstack/react-query";

const postSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  authorName: z.string().min(2, "Name is required"),
  authorEmail: z.string().email("Valid email is required").optional().or(z.literal("")),
  category: z.enum(["ideas", "suggestions", "charity", "general"]),
});

type PostFormValues = z.infer<typeof postSchema>;

export default function Community() {
  const [activeTab, setActiveTab] = useState<BlogPostCategory | "all">("all");
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createPost = useCreateBlogPost();

  const categoryParam = activeTab === "all" ? undefined : (activeTab as any);

  const { data: posts = [], isLoading } = useListBlogPosts(
    { category: categoryParam }, 
    { query: { queryKey: getListBlogPostsQueryKey({ category: categoryParam }) } }
  );

  const approvedPosts = posts.filter(p => p.status === "approved");

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      content: "",
      authorName: "",
      authorEmail: "",
      category: "general",
    },
  });

  function onSubmit(data: PostFormValues) {
    createPost.mutate({ data: { ...data, authorEmail: data.authorEmail || undefined } }, {
      onSuccess: () => {
        toast({
          title: "Post Submitted",
          description: "Your post has been submitted for review. It will appear once approved.",
        });
        setOpen(false);
        form.reset();
        queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey({ category: categoryParam }) });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to submit post.",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <MainLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <MessageSquare className="h-12 w-12 mx-auto mb-6 text-secondary" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Community Voices</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Share ideas, suggestions, and thoughts with the AlwaysTrueUSA community.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 max-w-5xl">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <Tabs defaultValue="all" onValueChange={(v) => setActiveTab(v as any)} className="w-full sm:w-auto">
            <TabsList>
              <TabsTrigger value="all">All Posts</TabsTrigger>
              <TabsTrigger value="ideas">Ideas</TabsTrigger>
              <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
              <TabsTrigger value="charity">Charity</TabsTrigger>
              <TabsTrigger value="general">General</TabsTrigger>
            </TabsList>
          </Tabs>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="secondary" className="font-bold w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" /> Share an Idea
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Submit a Post</DialogTitle>
                <DialogDescription>
                  Share your thoughts with the community. Posts are reviewed before publishing.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="Post title" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="ideas">Idea</SelectItem>
                            <SelectItem value="suggestions">Suggestion</SelectItem>
                            <SelectItem value="charity">Charity Experience</SelectItem>
                            <SelectItem value="general">General Discussion</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="authorName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="authorEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email (Optional)</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Content</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Share your thoughts..." className="min-h-[150px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="pt-4 flex justify-end">
                    <Button type="submit" disabled={createPost.isPending}>
                      {createPost.isPending ? "Submitting..." : "Submit for Review"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
                  <div className="h-4 bg-muted rounded w-full mb-2"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : approvedPosts.length === 0 ? (
          <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed">
            <h3 className="text-xl font-medium text-foreground mb-2">No community posts yet</h3>
            <p className="text-muted-foreground mb-4">Be the first to share an idea or suggestion.</p>
            <Button variant="outline" onClick={() => setOpen(true)}>Write a Post</Button>
          </div>
        ) : (
          <div className="space-y-6">
            {approvedPosts.map((post) => (
              <Card key={post.id} className="border-border/60 hover:shadow-sm transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(post.createdAt), "MMM d, yyyy")}
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-serif text-primary">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 leading-relaxed whitespace-pre-line mb-6">
                    {post.content}
                  </p>
                  <div className="flex items-center gap-2 pt-4 border-t">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {post.authorName.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-sm text-foreground">{post.authorName}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
