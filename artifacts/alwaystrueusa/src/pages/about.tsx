import { MainLayout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <MainLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About AlwaysTrueUSA</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl">
            A politically conservative spiritual think tank dedicated to transcendental spiritual elevation through collective charitable effort.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Mission</h2>
              <div className="prose prose-lg">
                <p className="lead font-medium text-foreground/90 text-xl leading-relaxed border-l-4 border-secondary pl-6 italic mb-6">
                  "AlwaysTrueUSA is a politically conservative spiritual think tank dedicated to transcendental spiritual elevation through collective charitable effort and unity through awareness and education."
                </p>
                <p>
                  We strive to be the voice for change and spiritual elevation that the United States needs today. No one is perfect but we do believe in being the best version of humanity we can be. We strive to grow our numbers and develop our support base to change one step at a time the face of our culture.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Core Focus Areas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Political Awareness",
                  "Standard Education",
                  "Child Care Assistance",
                  "Homelessness Support",
                  "Drug Addiction Recovery",
                  "Hunger Relief",
                  "Employment Services"
                ].map((cause, i) => (
                  <Card key={i} className="bg-muted/30 border-muted">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-secondary" />
                      <span className="font-semibold text-foreground/90">{cause}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          <div>
            <div className="sticky top-28 space-y-8">
              <Card className="border-border shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-bold text-primary mb-4">Organization Info</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <strong className="block text-muted-foreground mb-1">Founder</strong>
                      <span>Paul D. Church Jr.</span>
                    </div>
                    <div>
                      <strong className="block text-muted-foreground mb-1">Headquarters</strong>
                      <span>Linden, NC 28356</span>
                    </div>
                    <div>
                      <strong className="block text-muted-foreground mb-1">Contact</strong>
                      <span>(629) 309-3479</span><br/>
                      <span>alwaystrueusa@gmail.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-secondary/10 p-6 rounded-lg text-center">
                <h3 className="font-serif text-lg font-bold text-primary mb-2">Support Our Cause</h3>
                <p className="text-sm text-muted-foreground mb-4">Help us make a difference in our community.</p>
                <a href="/contribute" className="inline-block w-full bg-secondary text-secondary-foreground text-center font-bold py-2 px-4 rounded hover:bg-secondary/90 transition-colors">
                  Contribute Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
