import { MainLayout } from "@/components/layout";
import { useListDonors, getListDonorsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { Heart } from "lucide-react";

export default function Donors() {
  const { data: donors = [], isLoading } = useListDonors({ type: "all" }, { query: { queryKey: getListDonorsQueryKey({ type: "all" }) } });

  // Only show public donors (assuming we filter out 'inquirer' type or just show those marked active)
  const publicDonors = donors.filter(d => d.type === "donor" || d.type === "subscriber");

  return (
    <MainLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Heart className="h-12 w-12 mx-auto mb-6 text-secondary" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Donor Honor Roll</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            We are deeply grateful for the generous supporters who make our mission possible.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-muted rounded w-1/4 mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : publicDonors.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed">
              <h3 className="text-xl font-medium text-foreground mb-2">No public donors yet</h3>
              <p className="text-muted-foreground">Be the first to join our honor roll.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {publicDonors.map((donor) => (
                <Card key={donor.id} className="border-l-4 border-l-secondary">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-1">{donor.name}</h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="capitalize">{donor.type}</span>
                      <span>Joined {format(new Date(donor.createdAt), "MMM yyyy")}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
