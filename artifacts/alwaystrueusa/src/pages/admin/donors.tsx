import { AdminLayout } from "@/components/admin-layout";
import { useListDonors, useDeleteDonor, getListDonorsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function AdminDonors() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: donors = [], isLoading } = useListDonors(
    { type: "all" },
    { query: { queryKey: getListDonorsQueryKey({ type: "all" }) } }
  );

  const deleteDonor = useDeleteDonor();

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to remove this donor?")) {
      deleteDonor.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Donor removed" });
          queryClient.invalidateQueries({ queryKey: getListDonorsQueryKey({ type: "all" }) });
        }
      });
    }
  };

  return (
    <AdminLayout>
      <Card>
        <CardHeader>
          <CardTitle>Donor Management</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
             <div className="space-y-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className="h-12 bg-muted animate-pulse rounded" />
               ))}
             </div>
          ) : donors.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No donors found.</p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donors.map((donor) => (
                    <TableRow key={donor.id}>
                      <TableCell className="font-medium">{donor.name}</TableCell>
                      <TableCell>{donor.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">{donor.type}</Badge>
                      </TableCell>
                      <TableCell>{format(new Date(donor.createdAt), "MMM d, yyyy")}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(donor.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
