import { MainLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, Home, HeartHandshake, Droplet, Briefcase, Users, Coffee } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Users,
      title: "Political Awareness",
      description: "Educational programs and initiatives designed to inform citizens about conservative values, civic duties, and pressing political issues affecting our nation and local communities."
    },
    {
      icon: BookOpen,
      title: "Standard Education",
      description: "Supporting foundational educational initiatives, providing resources for students, and advocating for curriculum that aligns with traditional American values."
    },
    {
      icon: HeartHandshake,
      title: "Child Care Assistance",
      description: "Helping families access quality, safe, and reliable care for their children so parents can work and provide for their households with peace of mind."
    },
    {
      icon: Home,
      title: "Homelessness",
      description: "Providing shelter assistance, essential resources, and transitional support to those experiencing homelessness in our communities."
    },
    {
      icon: Droplet,
      title: "Drug Addiction",
      description: "Supporting recovery and rehabilitation programs, offering faith-based counseling, and providing resources for individuals fighting addiction."
    },
    {
      icon: Coffee,
      title: "Hunger",
      description: "Operating food drives, partnering with local pantries, and ensuring that vulnerable families and individuals have reliable access to nutritious meals."
    },
    {
      icon: Briefcase,
      title: "Employment Services",
      description: "Job training, resume building, interview preparation, and placement assistance to help individuals secure stable employment and self-sufficiency."
    }
  ];

  return (
    <MainLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Services</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl">
            Putting our faith into action through dedicated community support programs.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <Card key={i} className="flex flex-col h-full border-border/60 hover:border-primary/20 transition-colors shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-2xl font-serif text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-base text-foreground/80 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
