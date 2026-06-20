import { AdminLayout } from "@/components/admin-layout";
import { useListNews, useDeleteNewsItem, useCreateNewsItem, getListNewsQueryKey, NewsItemInputCategory } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Trash2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const newsSchema = z.object({
  title: z.string().min(3, "Title is required"),
  summary: z.string().min(10, "Summary is required"),
  category: z.enum(["political", "charity", "pressing_needs"]),
  url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  source: z.string().optional(),
});

type NewsFormValues = z.infer<typeof newsSchema>;

export default function AdminNews() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  
  const { data: news = [], isLoading } = useListNews(
    { category: "all" },
    { query: { queryKey: getListNewsQueryKey({ category: "all" }) } }
  );

  const deleteNews = useDeleteNewsItem();
  const createNews = useCreateNewsItem();

  const form = useForm<NewsFormValues>({
    resolver: zodResolver(newsSchema),
    defaultValues: {
      title: "",
      summary: "",
      category: "political",
      url: "",
      source: "",
    },
  });

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this news item?")) {
      deleteNews.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "News item deleted" });
          queryClient.invalidateQueries({ queryKey: getListNewsQueryKey({ category: "all" }) });
        }
      });
    }
  };

  const onSubmit = (data: NewsFormValues) => {
    createNews.mutate({ data: { ...data, url: data.url || undefined, source: data.source || undefined } }, {
      onSuccess: () => {
        toast({ title: "News item created" });
        setOpen(false);
        form.reset();
        queryClient.invalidateQueries({ queryKey: getListNewsQueryKey({ category: "all" }) });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Manage News</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add News Item</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create News Item</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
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
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="political">Political</SelectItem>
                          <SelectItem value="charity">Charity</SelectItem>
                          <SelectItem value="pressing_needs">Pressing Needs</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="summary"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Summary</FormLabel>
                      <FormControl><Textarea {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="url"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>URL (Optional)</FormLabel>
                        <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="source"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Source (Optional)</FormLabel>
                        <FormControl><Input placeholder="e.g. Fox News" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={createNews.isPending}>Save</Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center text-muted-foreground">Loading...</div>
          ) : news.length === 0 ? (
             <div className="p-6 text-center text-muted-foreground">No news items found.</div>
          ) : (
            <div className="divide-y">
              {news.map(item => (
                <div key={item.id} className="p-4 flex justify-between items-start">
                  <div>
                    <div className="flex gap-2 mb-1">
                      <span className="text-xs uppercase font-bold text-secondary">{item.category}</span>
                      <span className="text-xs text-muted-foreground">{format(new Date(item.publishedAt), "MMM d, yyyy")}</span>
                    </div>
                    <h4 className="font-bold text-lg text-primary">{item.title}</h4>
                    <p className="text-sm text-foreground/80 mt-1 line-clamp-2">{item.summary}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
