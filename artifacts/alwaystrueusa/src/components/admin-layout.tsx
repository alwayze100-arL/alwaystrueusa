import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, FileText, Calendar, MessageSquare, Newspaper, DollarSign, LogOut } from "lucide-react";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout } = useAuth();

  const NAV_ITEMS = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/donations", icon: DollarSign, label: "Donations" },
    { href: "/admin/donors", icon: Users, label: "Donors" },
    { href: "/admin/blog", icon: FileText, label: "Blog Moderation" },
    { href: "/admin/news", icon: Newspaper, label: "News & Updates" },
    { href: "/admin/messages", icon: MessageSquare, label: "Messages" },
    { href: "/admin/calendar", icon: Calendar, label: "Calendar" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col md:flex-row bg-muted/20">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-primary text-primary-foreground flex flex-col md:min-h-screen">
        <div className="p-6 border-b border-primary-foreground/10">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="AlwaysTrueUSA" className="h-8 w-8 brightness-0 invert" />
            <span className="font-serif font-bold text-lg">Admin Portal</span>
          </div>
        </div>
        
        <nav className="flex-1 py-4 px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${
                location === item.href 
                  ? "bg-primary-foreground/10 text-white font-medium" 
                  : "text-primary-foreground/70 hover:bg-primary-foreground/5 hover:text-white"
              }`}>
                <item.icon className="h-5 w-5" />
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-primary-foreground/10">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-primary-foreground/70 hover:text-white hover:bg-primary-foreground/10"
            onClick={() => {
              logout();
              window.location.href = "/admin/login";
            }}
          >
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold text-primary">
            {NAV_ITEMS.find(item => item.href === location)?.label || "Dashboard"}
          </h1>
          <Button asChild variant="outline" size="sm">
            <Link href="/">View Public Site</Link>
          </Button>
        </div>
        {children}
      </main>
    </div>
  );
}
