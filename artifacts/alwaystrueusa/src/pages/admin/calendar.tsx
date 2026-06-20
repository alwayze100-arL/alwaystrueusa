import { AdminLayout } from "@/components/admin-layout";
import { useListCalendarEvents, useCreateCalendarEvent, useDeleteCalendarEvent, getListCalendarEventsQueryKey } from "@workspace/api-client-react";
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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const eventSchema = z.object({
  title: z.string().min(3, "Title is required"),
  date: z.string().min(1, "Date is required"),
  description: z.string().optional(),
  type: z.string().optional(),
});

type EventFormValues = z.infer<typeof eventSchema>;

export default function AdminCalendar() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  
  const { data: events = [], isLoading } = useListCalendarEvents({
    query: { queryKey: getListCalendarEventsQueryKey() }
  });

  const deleteEvent = useDeleteCalendarEvent();
  const createEvent = useCreateCalendarEvent();

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      date: new Date().toISOString().split('T')[0],
      description: "",
      type: "community",
    },
  });

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this event?")) {
      deleteEvent.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Event deleted" });
          queryClient.invalidateQueries({ queryKey: getListCalendarEventsQueryKey() });
        }
      });
    }
  };

  const onSubmit = (data: EventFormValues) => {
    // Add time part so it's a valid ISO timestamp if it's just a date
    const dateStr = data.date.includes('T') ? data.date : `${data.date}T12:00:00Z`;
    
    createEvent.mutate({ data: { ...data, date: dateStr } }, {
      onSuccess: () => {
        toast({ title: "Event created" });
        setOpen(false);
        form.reset();
        queryClient.invalidateQueries({ queryKey: getListCalendarEventsQueryKey() });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Manage Calendar</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add Event</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Calendar Event</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Event Title</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date</FormLabel>
                        <FormControl><Input type="date" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <FormControl><Input placeholder="e.g. Rally, Charity" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description (Optional)</FormLabel>
                      <FormControl><Textarea {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={createEvent.isPending}>Save Event</Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
             <div className="p-6 text-center text-muted-foreground">Loading...</div>
          ) : events.length === 0 ? (
             <div className="p-6 text-center text-muted-foreground">No events scheduled.</div>
          ) : (
            <div className="divide-y">
              {events.map(event => (
                <div key={event.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary rounded-md p-3 text-center min-w-[80px]">
                      <div className="text-sm font-bold uppercase">{format(new Date(event.date), "MMM")}</div>
                      <div className="text-2xl font-black leading-none">{format(new Date(event.date), "d")}</div>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{event.title}</h4>
                      {event.type && <span className="text-xs bg-secondary/20 text-secondary px-2 py-0.5 rounded-full mt-1 inline-block">{event.type}</span>}
                      {event.description && <p className="text-sm text-muted-foreground mt-1">{event.description}</p>}
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(event.id)} className="text-destructive">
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
