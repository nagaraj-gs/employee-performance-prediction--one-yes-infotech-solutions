export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  joinDate: string;
  performance: number;
  status: 'active' | 'inactive';
}

export interface Feedback {
  id: string;
  employeeId: number;
  employeeName: string;
  type: 'performance' | 'behavior' | 'goal' | 'general';
  rating: number;
  comment: string;
  date: string;
  reviewer: string;
  status: 'pending' | 'reviewed' | 'acknowledged';
}

export interface PaymentPlan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
  recommended?: boolean;
  color: string;
  description: string;
}