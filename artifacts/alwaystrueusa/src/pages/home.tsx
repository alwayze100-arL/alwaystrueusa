import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, HeartHandshake, BookOpen, Home as HomeIcon, Droplet, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground pt-8 pb-12">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1508344928928-7137b29de216?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold tracking-wide mb-3">
              Faith • Unity • Action
            </span>

            {/* Eagle image — near the top */}
            <div className="mb-4">
              <img
                src="/eagle-patriotic.png"
                alt="American Bald Eagle — Patriotic Symbol"
                className="w-full max-w-2xl rounded-xl shadow-2xl object-cover"
                style={{ maxHeight: "260px" }}
              />
            </div>

            {/* Small subtitle heading */}
            <h6 className="text-sm md:text-base font-serif font-semibold text-primary-foreground/80 tracking-wide mb-4 uppercase">
              Being the voice for change and spiritual elevation
            </h6>

            <p className="text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed">
              AlwaysTrueUSA is a politically conservative spiritual think tank dedicated to transcendental spiritual elevation through collective charitable effort and unity through awareness and education.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="secondary" className="font-bold text-base h-14 px-8">
                <Link href="/contribute">Contribute Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bold text-base h-14 px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link href="/about">Our Mission</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Highlight */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <HeartHandshake className="mx-auto h-12 w-12 text-secondary mb-6" />
            <h2 className="text-3xl font-serif font-bold text-primary mb-6">We Believe in Being the Best Version of Humanity</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              No one is perfect, but we strive to grow our numbers and develop our support base to change one step at a time the face of our culture. Through awareness, education, and direct charitable action, we are building a stronger, more united America rooted in conservative values.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Causes */}
      <section className="py-20 bg-muted/50 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-2">Our Primary Causes</h2>
              <p className="text-muted-foreground">The areas where we focus our charitable efforts.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href="/services">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "Standard Education", desc: "Supporting foundational educational initiatives." },
              { icon: HomeIcon, title: "Homelessness", desc: "Providing shelter and resources to those without homes." },
              { icon: HeartHandshake, title: "Child Care Assistance", desc: "Helping families access quality care for their children." },
              { icon: Droplet, title: "Drug Addiction", desc: "Supporting recovery and rehabilitation programs." },
              { icon: Briefcase, title: "Employment Services", desc: "Job training and placement assistance." },
              { icon: ArrowRight, title: "Political Awareness", desc: "Educating citizens on crucial political issues." },
            ].map((cause, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card p-6 rounded-lg shadow-sm border"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <cause.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{cause.title}</h3>
                <p className="text-muted-foreground mb-4">{cause.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/services">View All Causes</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-secondary text-secondary-foreground text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Join the Movement</h2>
          <p className="text-lg mb-8 text-secondary-foreground/90">
            Your contribution directly supports our initiatives across Linden and beyond. Together, we can elevate our culture and support those in need.
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-secondary hover:bg-white/90 font-bold text-lg h-14 px-8">
            <Link href="/contribute">Make a Donation</Link>
          </Button>
        </div>
      </section>
    </MainLayout>
  );
}
