import { AdminLayout } from "@/components/admin-layout";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { useGetStatsSummary, getGetStatsSummaryQueryKey, useGetRecentActivity, getGetRecentActivityQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, MessageSquare, FileText, Activity } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { isAdmin } = useAuth();
  const [, setLocation] = useLocation();

  if (!isAdmin) {
    setLocation("/admin/login");
    return null;
  }

  const { data: stats, isLoading: statsLoading } = useGetStatsSummary({
    query: { queryKey: getGetStatsSummaryQueryKey() }
  });

  const { data: activity = [], isLoading: activityLoading } = useGetRecentActivity({
    query: { queryKey: getGetRecentActivityQueryKey() }
  });

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Raised" 
          value={statsLoading ? "..." : `$${(stats?.totalRaised || 0).toLocaleString()}`} 
          icon={DollarSign} 
        />
        <StatCard 
          title="Total Donors" 
          value={statsLoading ? "..." : stats?.totalDonors.toString()} 
          icon={Users} 
        />
        <StatCard 
          title="Pending Posts" 
          value={statsLoading ? "..." : stats?.pendingBlogPosts.toString()} 
          icon={FileText} 
        />
        <StatCard 
          title="Unread Messages" 
          value={statsLoading ? "..." : stats?.unreadMessages.toString()} 
          icon={MessageSquare} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Donations Overview</CardTitle>
          </CardHeader>
          <CardContent className="min-h-[300px] flex items-center justify-center text-muted-foreground border-t bg-muted/10">
            {/* Chart placeholder - in a full implementation we'd use Recharts here with useGetDonationsByMonth */}
            <p>Chart data visualization would appear here.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activityLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex gap-4 animate-pulse">
                    <div className="h-8 w-8 rounded-full bg-muted shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : activity.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No recent activity.</p>
            ) : (
              <div className="space-y-6">
                {activity.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      {item.type === 'donation' && <DollarSign className="h-4 w-4 text-primary" />}
                      {item.type === 'donor_signup' && <Users className="h-4 w-4 text-primary" />}
                      {item.type === 'blog_post' && <FileText className="h-4 w-4 text-primary" />}
                      {item.type === 'contact_message' && <MessageSquare className="h-4 w-4 text-primary" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.description}</p>
                      <p className="text-xs text-muted-foreground">{format(new Date(item.createdAt), "MMM d, h:mm a")}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon }: { title: string, value: string | undefined, icon: any }) {
  return (
    <Card>
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-foreground">{value}</h3>
        </div>
        <div className="h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
          <Icon className="h-6 w-6" />
        </div>
      </CardContent>
    </Card>
  );
}
