export type Complaint = {
  id: string;
  category: ComplaintCategory;
  description: string;
  photoUrl?: string;
  location?: { lat: number; lng: number };
  status: 'Pending' | 'In Progress' | 'Solved';
  submittedBy: string; // User name or ID
  submittedByEmail: string;
  createdAt: Date;
  resolvedAt?: Date;
  feedback?: {
    rating: number;
    review: string;
  };
  aiSummary?: string;
};

export type ComplaintCategory = 'Drainage Block' | 'Water Leakage' | 'Waste Dumping' | 'Water Scarcity' | 'Electricity Shortage' | 'Poor Sanitation' | 'Network Issues' | 'Other';

export const complaintCategories: ComplaintCategory[] = [
  'Drainage Block',
  'Water Leakage',
  'Waste Dumping',
  'Water Scarcity',
  'Electricity Shortage',
  'Poor Sanitation',
  'Network Issues',
  'Other',
];

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'public';
};
