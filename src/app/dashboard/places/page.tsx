
"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PlaceCard } from "@/components/place-card";
import { Sparkles, Frown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const allPlaces: any[] = [
    { "name": "Paris", "description": "The city of love, lights, and art.", "image": { "src": "https://images.unsplash.com/photo-1502602898657-3e91760c0337?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Eiffel Tower" }},
    { "name": "Tokyo", "description": "A vibrant blend of ancient tradition and futuristic technology.", "image": { "src": "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Tokyo skyline" }},
    { "name": "Rome", "description": "Walk through history in the heart of the ancient Roman Empire.", "image": { "src": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Colosseum Rome" }},
    { "name": "New York", "description": "The city that never sleeps, full of iconic landmarks.", "image": { "src": "https://images.unsplash.com/photo-1546436836-07a91091f160?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "New York City" }},
    { "name": "London", "description": "A diverse and exciting city with a rich history.", "image": { "src": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "London bridge" }},
    { "name": "Sydney", "description": "Famous for its harbourfront Opera House and stunning beaches.", "image": { "src": "https://images.unsplash.com/photo-1524293581270-904b2d5d8afe?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Sydney Opera" }},
    { "name": "Cairo", "description": "Discover ancient pyramids and bustling markets.", "image": { "src": "https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Egypt pyramids" }},
    { "name": "Rio de Janeiro", "description": "Known for its Carnival, Copacabana beach, and Christ the Redeemer.", "image": { "src": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Rio Christ" }},
    { "name": "Kyoto", "description": "The former imperial capital, famous for its temples and gardens.", "image": { "src": "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Kyoto temple" }},
    { "name": "Barcelona", "description": "Home to Gaudí's fantastical architecture and a vibrant street life.", "image": { "src": "https://images.unsplash.com/photo-1587789202069-f57c833c6dde?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Barcelona architecture" }},
    { "name": "Dubai", "description": "A city of futuristic skyscrapers and luxury shopping.", "image": { "src": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Dubai skyline" }},
    { "name": "Santorini", "description": "Iconic blue-domed churches and breathtaking sunsets.", "image": { "src": "https://images.unsplash.com/photo-1533105079780-52b9be4ac20d?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Santorini Greece" }},
    { "name": "Machu Picchu", "description": "Ancient Incan city high in the Andes Mountains.", "image": { "src": "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Machu Picchu" }},
    { "name": "Agra", "description": "Home to the magnificent Taj Mahal, a monument of love.", "image": { "src": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Taj Mahal" }},
    { "name": "Prague", "description": "A fairytale city with a rich history and stunning architecture.", "image": { "src": "https://images.unsplash.com/photo-1595853589339-2c529a7779f7?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Prague castle" }},
    { "name": "Bangkok", "description": "A city of contrasts with action at every turn.", "image": { "src": "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Bangkok temple" }},
    { "name": "Venice", "description": "A unique city built on water, with canals instead of streets.", "image": { "src": "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Venice canals" }},
    { "name": "Amsterdam", "description": "Famous for its artistic heritage and intricate canal system.", "image": { "src": "https://images.unsplash.com/photo-1584343226270-2a8d3aa3315a?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Amsterdam canals" }},
    { "name": "Seoul", "description": "A modern metropolis with a deep-rooted history.", "image": { "src": "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Seoul palace" }},
    { "name": "Hanoi", "description": "The charming capital of Vietnam, known for its rich culture.", "image": { "src": "https://images.unsplash.com/photo-1555923199-a35f9922f3d6?q=80&w=800&auto=format&fit=crop", "width": 800, "height": 600, "hint": "Hanoi street" }}
];


export default function PlacesPage() {
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const searchQuery = searchParams.get("q");

  const places = useMemo(() => {
    if (!searchQuery) {
      return allPlaces;
    }
    return allPlaces.filter((dest) =>
      dest.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  useEffect(() => {
    const signupSuccess = searchParams.get("signup") === "success";
    if (searchParams.get("success") === "true") {
      toast({
        title: "🎉 You logged in to TourPlz!",
        description: "Welcome back! Let's plan your next adventure.",
      });
    }
  }, [searchParams, toast]);
  
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-5xl md:text-6xl font-headline tracking-tight">
          Discover Your Next Adventure
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Explore breathtaking places, find hidden gems with smart suggestions, and plan your perfect trip with TourPlz.
        </p>
        <Button size="lg" variant="brand">
          <Sparkles className="mr-2 h-5 w-5" />
          Find Hidden Gems Nearby
        </Button>
      </div>

      {places.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {places.map((dest) => (
            <PlaceCard
              key={dest.name}
              name={dest.name}
              description={dest.description}
              image={dest.image.src}
              width={dest.image.width}
              height={dest.image.height}
              hint={dest.image.hint}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
          <h2 className="mt-4 text-2xl font-semibold">No Places Found</h2>
          <p className="mt-2 text-muted-foreground">
            {searchQuery 
              ? `We couldn't find any places matching your search for "${searchQuery}".`
              : "Start searching to discover new places."
            }
          </p>
        </div>
      )}
    </div>
  );
}
