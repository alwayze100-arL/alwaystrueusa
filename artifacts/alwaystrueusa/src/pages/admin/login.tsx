import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminLogin() {
  const [pin, setPin] = useState("");
  const [, setLocation] = useLocation();
  const { login, isAdmin } = useAuth();
  const { toast } = useToast();

  // Redirect if already logged in
  if (isAdmin) {
    setLocation("/admin");
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(pin)) {
      toast({
        title: "Access Granted",
        description: "Welcome to the admin portal.",
      });
      setLocation("/admin");
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid admin PIN.",
        variant: "destructive",
      });
      setPin("");
    }
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md shadow-lg border-primary/20">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto h-16 w-16 bg-primary rounded-full flex items-center justify-center mb-4">
            <Lock className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="font-serif text-2xl text-primary">Admin Portal</CardTitle>
          <CardDescription>Enter your secure PIN to access the dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Enter Admin PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="text-center text-lg tracking-[0.5em] font-mono h-14"
                autoFocus
              />
              <p className="text-xs text-muted-foreground text-center">
                For demo purposes, use PIN: 1776
              </p>
            </div>
            <Button type="submit" className="w-full h-12 text-lg font-bold">
              Unlock Portal
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={() => setLocation("/")}>
              Return to Public Site
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
