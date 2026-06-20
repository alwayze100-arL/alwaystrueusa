import { MainLayout } from "@/components/layout";
import { useListNews, getListNewsQueryKey, NewsItemCategory } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function News() {
  const [activeTab, setActiveTab] = useState<NewsItemCategory | "all">("all");
  
  // Using type casting to appease TS, Orval generated types might be strict
  const categoryParam = activeTab === "all" ? undefined : (activeTab as any);
  
  const { data: news = [], isLoading } = useListNews(
    { category: categoryParam }, 
    { query: { queryKey: getListNewsQueryKey({ category: categoryParam }) } }
  );

  return (
    <MainLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">News & Updates</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl">
            Stay informed on our charitable actions, pressing needs, and political awareness campaigns.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 max-w-5xl">
        <Tabs defaultValue="all" onValueChange={(v) => setActiveTab(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="all">All News</TabsTrigger>
            <TabsTrigger value="political">Political</TabsTrigger>
            <TabsTrigger value="charity">Charity</TabsTrigger>
            <TabsTrigger value="pressing_needs">Pressing Needs</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2].map(i => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-6 bg-muted rounded w-3/4 mb-4"></div>
                      <div className="h-4 bg-muted rounded w-full mb-2"></div>
                      <div className="h-4 bg-muted rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : news.length === 0 ? (
              <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed">
                <h3 className="text-xl font-medium text-foreground mb-2">No news items found</h3>
                <p className="text-muted-foreground">Check back later for updates.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {news.map((item) => (
                  <Card key={item.id} className="overflow-hidden border-border/50 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      {item.imageUrl && (
                        <div className="md:w-1/3 h-48 md:h-auto bg-muted">
                          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className={`p-6 flex flex-col justify-between ${item.imageUrl ? 'md:w-2/3' : 'w-full'}`}>
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                              {item.category.replace('_', ' ')}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              • {format(new Date(item.publishedAt), "MMM d, yyyy")}
                            </span>
                          </div>
                          <h3 className="text-2xl font-serif font-bold text-primary mb-3">
                            {item.title}
                          </h3>
                          <p className="text-foreground/80 leading-relaxed mb-6">
                            {item.summary}
                          </p>
                        </div>
                        
                        {(item.url || item.source) && (
                          <div className="flex items-center justify-between pt-4 border-t">
                            {item.source && (
                              <span className="text-sm font-medium text-muted-foreground">
                                Source: {item.source}
                              </span>
                            )}
                            {item.url && (
                              <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-primary hover:text-secondary transition-colors">
                                Read full article <ExternalLink className="ml-1 h-4 w-4" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
