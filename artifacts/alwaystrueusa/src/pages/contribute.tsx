import { MainLayout } from "@/components/layout";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCreateCheckoutSession, useCreateDonor } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { HeartHandshake } from "lucide-react";

const donateSchema = z.object({
  amount: z.number().min(1, "Amount must be at least $1"),
  donorName: z.string().min(2, "Name is required"),
  donorEmail: z.string().email("Valid email is required"),
  schedule: z.enum(["one_time", "monthly"]),
  joinRegistry: z.boolean().default(false),
});

type DonateFormValues = z.infer<typeof donateSchema>;

export default function Contribute() {
  const { toast } = useToast();
  const createSession = useCreateCheckoutSession();
  const createDonor = useCreateDonor();

  const [customAmount, setCustomAmount] = useState<string>("");

  const form = useForm<DonateFormValues>({
    resolver: zodResolver(donateSchema),
    defaultValues: {
      amount: 50,
      donorName: "",
      donorEmail: "",
      schedule: "one_time",
      joinRegistry: false,
    },
  });

  const presetAmounts = [10, 25, 50, 100];
  const selectedAmount = form.watch("amount");
  const schedule = form.watch("schedule");

  function onSubmit(data: DonateFormValues) {
    if (data.joinRegistry && data.schedule === "monthly") {
      // Register donor asynchronously
      createDonor.mutate({
        data: {
          name: data.donorName,
          email: data.donorEmail,
          type: "subscriber",
          donationSchedule: "monthly",
        }
      });
    }

    createSession.mutate({
      data: {
        amount: data.amount * 100, // cents
        donorName: data.donorName,
        donorEmail: data.donorEmail,
        schedule: data.schedule,
      }
    }, {
      onSuccess: (session) => {
        if (session.url) {
          window.location.href = session.url;
        }
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Could not initiate checkout. Please try again.",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <MainLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <HeartHandshake className="h-12 w-12 mx-auto mb-6 text-secondary" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contribute to the Cause</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Your generous contribution supports our efforts to elevate our community and uphold traditional American values.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">Make a Difference Today</h2>
              <p className="text-muted-foreground leading-relaxed">
                AlwaysTrueUSA relies on the support of patriotic citizens like you. Every dollar goes toward our core initiatives, from providing childcare assistance and fighting homelessness, to promoting political awareness and traditional education.
              </p>
            </div>
            
            <Card className="bg-muted/50 border-muted">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Venmo</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Send any amount instantly via Venmo — no account required beyond the app.
                </p>
                <div className="flex items-center gap-3 p-3 bg-background border rounded">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "#008CFF" }}>
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.077 3c.315.522.458 1.059.458 1.748 0 2.175-1.856 5.002-3.367 6.99H10.94L9.384 3.56l4.787-.457 1.132 4.579c1.059-1.729 2.374-4.348 2.374-6.147 0-.4-.069-.78-.173-1.136L19.077 3zM4.923 21l1.397-13.219 5.004.316-1.405 12.903H4.923z"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-foreground uppercase mb-1">Venmo Username</div>
                    <a
                      href="https://venmo.com/Paul-Church-44"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-mono font-semibold text-primary hover:underline"
                    >
                      @Paul-Church-44
                    </a>
                  </div>
                  <a
                    href="https://venmo.com/Paul-Church-44"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded text-white"
                    style={{ backgroundColor: "#008CFF" }}
                  >
                    Open in Venmo
                  </a>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Include your name in the Venmo note so we can recognize your contribution.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-muted/50 border-muted">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Cryptocurrency Donations</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We also accept contributions via Bitcoin and Ethereum.
                </p>
                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-bold text-foreground uppercase">BTC Address:</span>
                    <code className="block p-2 bg-background border rounded text-xs mt-1 break-all">
                      bc1qtptsnzn4whwzsedha9atm8h26cq3mkrthsqzmq
                    </code>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-foreground uppercase">USDT Address (ERC-20):</span>
                    <code className="block p-2 bg-background border rounded text-xs mt-1 break-all">
                      0xBc10E56090dD5eDD6f913f2ac317312e9f8e7625
                    </code>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="shadow-lg border-border/60">
              <CardHeader className="bg-muted/30 border-b">
                <CardTitle className="font-serif text-2xl text-primary">Donation Details</CardTitle>
                <CardDescription>Select your contribution preference.</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    <FormField
                      control={form.control}
                      name="schedule"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Tabs 
                              defaultValue={field.value} 
                              onValueChange={field.onChange}
                              className="w-full"
                            >
                              <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="one_time">One-time</TabsTrigger>
                                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                              </TabsList>
                            </Tabs>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <div>
                      <label className="mb-3 block text-sm font-medium leading-none">Select Amount</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                        {presetAmounts.map((amt) => (
                          <Button
                            key={amt}
                            type="button"
                            variant={selectedAmount === amt && customAmount === "" ? "default" : "outline"}
                            className={selectedAmount === amt && customAmount === "" ? "bg-primary text-primary-foreground" : ""}
                            onClick={() => {
                              form.setValue("amount", amt);
                              setCustomAmount("");
                            }}
                          >
                            ${amt}
                          </Button>
                        ))}
                      </div>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Input 
                          type="number" 
                          min="1"
                          placeholder="Custom Amount" 
                          className="pl-8"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            const val = parseInt(e.target.value);
                            if (!isNaN(val)) form.setValue("amount", val);
                          }}
                        />
                      </div>
                      {form.formState.errors.amount && (
                        <p className="text-sm font-medium text-destructive mt-2">{form.formState.errors.amount.message}</p>
                      )}
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                      <FormField
                        control={form.control}
                        name="donorName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="donorEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {schedule === "monthly" && (
                        <FormField
                          control={form.control}
                          name="joinRegistry"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>
                                  Join Donor Honor Roll
                                </FormLabel>
                                <CardDescription>
                                  List my name publicly on the Donors page as a monthly subscriber.
                                </CardDescription>
                              </div>
                            </FormItem>
                          )}
                        />
                      )}
                    </div>

                    <Button type="submit" size="lg" className="w-full font-bold text-lg" disabled={createSession.isPending}>
                      {createSession.isPending ? "Processing..." : `Donate $${selectedAmount || 0}`}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
