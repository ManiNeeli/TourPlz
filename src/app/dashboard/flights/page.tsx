"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Sparkles, Plane, Users, ArrowRight, Loader2, Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { getCostEstimation } from "@/ai/flows/cost-estimation-flow";


export default function FlightsPage() {
  const searchParams = useSearchParams();
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState<Date | undefined>(new Date());
  const [returnDate, setReturnDate] = useState<Date | undefined>();
  const [passengers, setPassengers] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [isEstimating, setIsEstimating] = useState(false);

  useEffect(() => {
    const dest = searchParams.get("destination");
    if (dest) {
      setDestination(decodeURIComponent(dest));
    }
  }, [searchParams]);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate a search operation
    setTimeout(() => {
      setIsSearching(false);
      toast({
        title: "✈️ No flights found",
        description: "We couldn't find any flights for your search. Try different dates or airports.",
      });
    }, 2000);
  };

   const handleAiEstimate = async () => {
    if (!destination) {
      toast({
        variant: "destructive",
        title: "Destination needed",
        description: "Please enter a destination to get a cost estimate.",
      });
      return;
    }
    setIsEstimating(true);
    try {
      const result = await getCostEstimation({ destination, category: 'flight' });
      toast({
        title: "✨ Instant Price Estimate",
        description: result.estimate,
      });
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch cost estimate.",
      });
    } finally {
      setIsEstimating(false);
    }
  };


  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Find Your Flight</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Search for the best deals on flights to your next destination.
        </p>
      </div>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Plane className="h-6 w-6 text-primary" />
            <span>Search for Flights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-end">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="space-y-2">
                  <Label htmlFor="departure">From</Label>
                  <Input 
                    id="departure" 
                    placeholder="e.g., New York (JFK)"
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                  />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="destination">To</Label>
                  <Input 
                    id="destination" 
                    placeholder="e.g., Paris (CDG)" 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="space-y-2">
                  <Label htmlFor="departure-date">Departure</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="departure-date"
                        variant={"outline"}
                        className={cn("w-full justify-start text-left font-normal", !departureDate && "text-muted-foreground")}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {departureDate ? format(departureDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={departureDate} onSelect={setDepartureDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="return-date">Return</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="return-date"
                        variant={"outline"}
                        className={cn("w-full justify-start text-left font-normal", !returnDate && "text-muted-foreground")}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {returnDate ? format(returnDate, "PPP") : <span>One way</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={returnDate} onSelect={setReturnDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
            </div>
             <div className="space-y-2">
              <Label htmlFor="passengers">Passengers</Label>
               <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setPassengers(p => Math.max(1, p - 1))}><Minus className="h-4 w-4"/></Button>
                 <Input id="passengers" value={`${passengers} Adult${passengers > 1 ? 's' : ''}`} readOnly className="text-center" />
                <Button variant="outline" size="icon" onClick={() => setPassengers(p => p + 1)}><Plus className="h-4 w-4"/></Button>
               </div>
            </div>
            <Button size="lg" onClick={handleSearch} disabled={isSearching} className="h-auto">
              {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isSearching ? "Searching..." : "Search Flights"}
            </Button>
          </div>
          <div className="mt-4 flex justify-end">
            <Button variant="ghost" className="text-accent hover:text-accent-foreground" onClick={handleAiEstimate} disabled={isEstimating}>
              {isEstimating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
              Instant Price Estimate
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-12 text-center">
        <Users className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">Search for flights to see results</h3>
        <p className="mt-2 text-muted-foreground">Your journey begins with a single search.</p>
      </div>
    </div>
  );
}
