
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function CounselorBookingPage() {
  const [name, setName] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const { toast } = useToast();

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  // This is a placeholder for a real save function
  const handleSaveBooking = async () => {
    return new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !date || !time || !contactNumber) {
      toast({
        title: "Incomplete Form",
        description: "Please fill out all the fields.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);

    // Placeholder for saving to Firestore
    console.log("Saving booking:", {
      name,
      date: format(date, "yyyy-MM-dd"),
      time,
      contactNumber,
      counselingMode: "Voice Call",
      status: "pending",
    });

    await handleSaveBooking();

    setIsLoading(false);
    setIsBooked(true);
  };
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  if (isBooked) {
    return (
      <div className="container py-12 md:py-16 flex items-center justify-center">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md w-full"
        >
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-green-100 dark:bg-green-900/50 rounded-full p-3 w-fit">
                <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle className="mt-4">Booking Confirmed!</CardTitle>
              <CardDescription>
                Your appointment has been successfully scheduled. We will contact you at the provided number.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setIsBooked(false)}>Book Another Session</Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={{ y: -5, scale: 1.02 }}
        className="max-w-md mx-auto"
      >
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Book a Counseling Session</CardTitle>
            <CardDescription>
              Fill out the form below to schedule your voice call.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                 <div className="space-y-2">
                   <Label htmlFor="time">Time</Label>
                    <Select onValueChange={setTime} value={time}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(slot => (
                          <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                 </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactNumber">Contact Number</Label>
                <Input id="contactNumber" type="tel" placeholder="+91 12345 67890" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} required />
              </div>

              <div className="space-y-2">
                <Label>Counseling Mode</Label>
                <Input value="Voice Call" readOnly disabled className="bg-muted" />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait</> : "Confirm Booking"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
