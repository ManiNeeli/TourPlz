import { PublicHeader } from "@/components/public-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Bed, UtensilsCrossed, Compass } from "lucide-react";
import Image from "next/image";
import imageData from "@/lib/placeholder-images.json";
import { Button } from "@/components/ui/button";
import Link from "next/link";


const features = [
  {
    icon: Compass,
    title: "Discover Places",
    description: "Explore a curated list of popular and hidden gem places from around the world. Get inspired for your next journey.",
  },
  {
    icon: Sparkles,
    title: "Smart Insights",
    description: "Get detailed information about any place, including attractions, and local cuisine, with smart suggestions.",
  },
  {
    icon: Bed,
    title: "Book Your Stay",
    description: "Find and book the perfect hotel or room for your trip with our integrated booking system. Compare prices and amenities.",
  },
  {
    icon: UtensilsCrossed,
    title: "Dine Like a Local",
    description: "Reserve tables at top-rated restaurants and discover the best local food spots to make your trip unforgettable.",
  }
];

const galleryImages = [
  imageData.homepageGallery1,
  imageData.homepageGallery2,
  imageData.homepageGallery3,
  imageData.homepageGallery4,
  imageData.homepageGallery5,
  imageData.homepageGallery6
];


export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />
      <main className="flex-1">
        <section className="relative py-28 md:py-40 text-center text-white">
            <div className="absolute inset-0">
                <Image 
                    src={imageData.hero.src}
                    alt="Scenic mountain landscape"
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="background landscape"
                />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>
            <div className="container relative max-w-4xl">
                <h1 className="text-5xl md:text-7xl font-headline tracking-tight">
                Your Adventure Awaits
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-slate-200">
                TourPlz is your personal travel companion. Discover breathtaking places, find hidden gems, book your stay, and plan the perfect trip, all in one place.
                </p>
                 <div className="mt-8">
                    <Button asChild size="lg" variant="brand">
                        <Link href="/dashboard/planner">Plan Your Trip Now <Sparkles className="ml-2 h-5 w-5"/></Link>
                    </Button>
                </div>
            </div>
        </section>
        
        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline">What TourPlz Can Do For You</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                From inspiration to reservation, we've got you covered.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center shadow-sm hover:shadow-lg transition-shadow bg-card border-secondary">
                  <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <feature.icon className="h-6 w-6 text-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-16 md:py-24 bg-secondary/50">
            <div className="container mx-auto max-w-7xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-headline">Get Inspired</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                        Explore beautiful places from around the globe.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {galleryImages.map((img, index) => (
                        <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg group">
                            <Image 
                                src={img.src}
                                alt={img.hint}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={img.hint}
                            />
                             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

      </main>
      <footer className="bg-card py-6 border-t border-secondary">
        <div className="container mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} TourPlz. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
