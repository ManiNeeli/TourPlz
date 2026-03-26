"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Sparkles, Car, Train, Bus, Loader2, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";

export default function TransportationPage() {
  const searchParams = useSearchParams();
  const [locations, setLocations] = useState<string[]>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [transportType, setTransportType] = useState("car");
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const locationsParam = searchParams.get("locations");
    if (locationsParam) {
      try {
        const parsedLocations = JSON.parse(decodeURIComponent(locationsParam));
        setLocations(parsedLocations);
        if (parsedLocations.length > 0) {
            setFrom(parsedLocations[0]);
        }
        if (parsedLocations.length > 1) {
            setTo(parsedLocations[1]);
        }
      } catch (e) {
        console.error("Failed to parse locations from URL", e);
      }
    }
  }, [searchParams]);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate a search operation
    setTimeout(() => {
        setIsSearching(false);
        toast({
            title: `No ${transportType}s found`,
            description: "We couldn't find any ground transportation options for your search.",
        });
    }, 2000);
  };

  const getTransportIcon = (type: string) => {
    switch(type) {
        case 'car': return <Car className="h-6 w-6 text-primary" />;
        case 'train': return <Train className="h-6 w-6 text-primary" />;
        case 'bus': return <Bus className="h-6 w-6 text-primary" />;
        default: return <Car className="h-6 w-6 text-primary" />;
    }
  }

  const getTransportTitle = (type: string) => {
    switch(type) {
        case 'car': return "Rent a Car";
        case 'train': return "Book a Train";
        case 'bus': return "Find a Bus";
        default: return "Find a Ride";
    }
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Book Ground Transportation</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Arrange travel by car, train, or bus to get between your destinations.
        </p>
      </div>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            {getTransportIcon(transportType)}
            <span>{getTransportTitle(transportType)}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-end">
            <div className="space-y-2">
                <Label htmlFor="from-location">From</Label>
                <Select value={from} onValueChange={setFrom}>
                    <SelectTrigger id="from-location">
                        <SelectValue placeholder="Select departure" />
                    </SelectTrigger>
                    <SelectContent>
                        {locations.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="to-location">To</Label>
                <Select value={to} onValueChange={setTo}>
                    <SelectTrigger id="to-location">
                        <SelectValue placeholder="Select arrival" />
                    </SelectTrigger>
                    <SelectContent>
                        {locations.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="transport-type">Mode of Travel</Label>
              <Select value={transportType} onValueChange={setTransportType}>
                <SelectTrigger id="transport-type">
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="car">Car Rental</SelectItem>
                  <SelectItem value="train">Train</SelectItem>
                  <SelectItem value="bus">Bus</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="lg" onClick={handleSearch} disabled={isSearching} className="h-auto">
              {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-12 text-center">
        <ArrowRight className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">Search for transportation to see results</h3>
        <p className="mt-2 text-muted-foreground">Your next leg of the journey is just a click away.</p>
      </div>
    </div>
  );
}
