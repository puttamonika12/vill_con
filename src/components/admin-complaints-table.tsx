"use client";

import { useState, useMemo } from "react";
import type { Complaint } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { summarizeResolvedTickets } from "@/ai/flows/summarize-resolved-tickets";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface AdminComplaintsTableProps {
  complaints: Complaint[];
}

export function AdminComplaintsTable({
  complaints: initialComplaints,
}: AdminComplaintsTableProps) {
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isDetailViewOpen, setIsDetailViewOpen] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const sortedComplaints = useMemo(() => {
    return [...complaints].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [complaints]);

  const handleStatusChange = (id: string, status: Complaint["status"]) => {
    setComplaints(
      complaints.map((c) => (c.id === id ? { ...c, status, resolvedAt: status === 'Solved' ? new Date() : undefined } : c))
    );
  };

  const handleDelete = (id: string) => {
    setComplaints(complaints.filter((c) => c.id !== id));
  };

  const handleViewDetails = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setAiSummary(complaint.aiSummary || null);
    setIsDetailViewOpen(true);
  };

  const handleGenerateSummary = async () => {
    if (!selectedComplaint || !selectedComplaint.feedback) return;
    setIsAiLoading(true);
    try {
        const result = await summarizeResolvedTickets({
            complaintDescription: selectedComplaint.description,
            feedback: selectedComplaint.feedback.review,
        });
        setAiSummary(result.summary);
        setComplaints(complaints.map(c => c.id === selectedComplaint.id ? {...c, aiSummary: result.summary} : c));
    } catch (error) {
        console.error("Failed to generate AI summary:", error);
    } finally {
        setIsAiLoading(false);
    }
  };
  
  return (
    <>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Submitted On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedComplaints.map((complaint) => (
              <TableRow key={complaint.id}>
                <TableCell className="font-medium">{complaint.id}</TableCell>
                <TableCell>{complaint.category}</TableCell>
                <TableCell>
                  {format(complaint.createdAt, "dd MMM yyyy")}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      complaint.status === "In Progress" ? "secondary"
                      : complaint.status === "Pending" ? "destructive"
                      : "default"
                    }
                    className={
                      cn(complaint.status === "Solved" && "bg-accent text-accent-foreground hover:bg-accent/80 border-transparent")
                    }
                  >
                    {complaint.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleViewDetails(complaint)}>
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleStatusChange(complaint.id, 'Pending')}>
                        Mark as Pending
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusChange(complaint.id, 'In Progress')}>
                        Mark as In Progress
                      </DropdownMenuItem>
                       <DropdownMenuItem onClick={() => handleStatusChange(complaint.id, 'Solved')}>
                        Mark as Solved
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => handleDelete(complaint.id)}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {selectedComplaint && (
        <Dialog open={isDetailViewOpen} onOpenChange={setIsDetailViewOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Complaint Details: {selectedComplaint.id}</DialogTitle>
              <DialogDescription>
                Category: {selectedComplaint.category} &bull; Submitted by: {selectedComplaint.submittedByEmail}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto pr-4">
              {selectedComplaint.photoUrl && (
                  <Image
                    src={selectedComplaint.photoUrl}
                    alt="Complaint photo"
                    width={500}
                    height={300}
                    className="rounded-lg object-cover w-full"
                    data-ai-hint="complaint image"
                  />
              )}
              <p><strong className="font-medium">Description:</strong> {selectedComplaint.description}</p>
              {selectedComplaint.feedback && (
                  <div className="p-3 bg-muted/50 rounded-md">
                      <h4 className="font-semibold mb-2">User Feedback</h4>
                      <p><strong>Rating:</strong> {selectedComplaint.feedback.rating}/5</p>
                      <p><strong>Review:</strong> {selectedComplaint.feedback.review}</p>
                  </div>
              )}
              {selectedComplaint.status === 'Solved' && selectedComplaint.feedback && (
                  <div className="space-y-2">
                      <h4 className="font-semibold">AI Summary</h4>
                      {aiSummary ? (
                          <Textarea value={aiSummary} readOnly rows={5} className="bg-muted" />
                      ) : (
                          <Button onClick={handleGenerateSummary} disabled={isAiLoading}>
                              {isAiLoading ? 'Generating...' : 'Generate AI Summary'}
                          </Button>
                      )}
                  </div>
              )}
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setIsDetailViewOpen(false)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
