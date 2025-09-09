import type { Complaint } from "@/lib/types";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "@/components/icons";
import { MapPin, Star, Phone } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface ComplaintCardProps {
  complaint: Complaint;
}

export function ComplaintCard({ complaint }: ComplaintCardProps) {
  
  return (
    <Card className="flex flex-col overflow-hidden">
      {complaint.photoUrl && (
        <div className="relative h-48 w-full">
            <Image
                src={complaint.photoUrl}
                alt={`Complaint: ${complaint.category}`}
                fill
                className="object-cover"
                data-ai-hint="complaint image"
            />
        </div>
      )}
      <CardHeader>
        <div className="flex items-start justify-between">
            <div>
                <CardTitle className="flex items-center gap-2 text-xl mb-1">
                    <CategoryIcon category={complaint.category} className="h-5 w-5 text-primary" />
                    {complaint.category}
                </CardTitle>
                <CardDescription>
                    Submitted by {complaint.submittedBy} &bull;{' '}
                    {formatDistanceToNow(complaint.createdAt, { addSuffix: true })}
                </CardDescription>
            </div>
            <Badge
                variant={
                    complaint.status === "In Progress"
                    ? "secondary"
                    : complaint.status === "Pending"
                    ? "destructive"
                    : "default"
                }
                className={
                    cn(complaint.status === "Solved" && "bg-accent text-accent-foreground hover:bg-accent/80 border-transparent")
                }
                >
                {complaint.status}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-foreground/80 line-clamp-3">{complaint.description}</p>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        {complaint.location && (
            <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4" />
                <span>Location shared</span>
            </div>
        )}
        {complaint.status === 'Solved' && complaint.feedback && (
          <div className="w-full p-4 bg-accent/20 rounded-lg">
            <h4 className="font-semibold mb-2">Feedback</h4>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn("h-5 w-5",
                    i < complaint.feedback!.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
                  )}
                />
              ))}
            </div>
            <p className="text-sm italic text-foreground/70">"{complaint.feedback.review}"</p>
          </div>
        )}
        {complaint.status === 'Solved' && !complaint.feedback && (
            <Button variant="link" className="p-0 h-auto text-primary">Leave Feedback</Button>
        )}
      </CardFooter>
    </Card>
  );
}
