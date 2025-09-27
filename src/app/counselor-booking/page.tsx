import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function CounselorBookingPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
             <div className="flex justify-center items-center mb-4">
               <Calendar className="h-12 w-12 text-primary" />
             </div>
            <CardTitle>Counselor Booking</CardTitle>
            <CardDescription>
              This feature is coming soon.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground">
                We are working on a system to help you connect with professional counselors. Please check back later.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
