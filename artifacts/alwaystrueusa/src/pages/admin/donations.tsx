import { AdminLayout } from "@/components/admin-layout";
import { useListDonations, getListDonationsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminDonations() {
  const { data: donations = [], isLoading } = useListDonations({
    query: { queryKey: getListDonationsQueryKey() }
  });

  return (
    <AdminLayout>
      <Card>
        <CardHeader>
          <CardTitle>Donation Log</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-12 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : donations.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No donations found.</p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Donor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id}>
                      <TableCell>{format(new Date(donation.createdAt), "MMM d, yyyy")}</TableCell>
                      <TableCell>
                        <div className="font-medium">{donation.donorName}</div>
                        <div className="text-xs text-muted-foreground">{donation.donorEmail}</div>
                      </TableCell>
                      <TableCell className="font-bold">${(donation.amount / 100).toFixed(2)}</TableCell>
                      <TableCell className="capitalize">{donation.schedule.replace('_', '-')}</TableCell>
                      <TableCell>
                        <Badge variant={
                          donation.status === 'completed' ? 'default' :
                          donation.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {donation.status}
                        </Badge>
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
