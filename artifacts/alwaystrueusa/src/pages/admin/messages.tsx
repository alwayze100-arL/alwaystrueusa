import { AdminLayout } from "@/components/admin-layout";
import { useListContactMessages, getListContactMessagesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

export default function AdminMessages() {
  const { data: messages = [], isLoading } = useListContactMessages({
    query: { queryKey: getListContactMessagesQueryKey() }
  });

  return (
    <AdminLayout>
      <Card>
        <CardHeader>
          <CardTitle>Contact Messages</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No messages found.</p>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="p-4 border rounded-lg bg-card">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-primary">{msg.subject}</h4>
                      <p className="text-sm text-muted-foreground">From: {msg.name} ({msg.email}) {msg.phone && `• ${msg.phone}`}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{format(new Date(msg.createdAt), "MMM d, h:mm a")}</span>
                  </div>
                  <p className="mt-2 text-sm whitespace-pre-wrap text-foreground/90">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
