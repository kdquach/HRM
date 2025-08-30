export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  fullName: string;
  avatar?: string;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: string;
  salary: number;
  hireDate: string;
  status: 'active' | 'inactive' | 'terminated';
  avatar?: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  managerId?: string;
  employeeCount: number;
  budget: number;
  status: 'active' | 'inactive';
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  baseSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  payPeriod: string;
  status: 'draft' | 'processed' | 'paid';
}

export interface Performance {
  id: string;
  employeeId: string;
  employeeName: string;
  reviewPeriod: string;
  score: number;
  goals: string[];
  feedback: string;
  reviewerId: string;
  status: 'draft' | 'completed';
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  salary: {
    min: number;
    max: number;
  };
  description: string;
  requirements: string[];
  status: 'open' | 'closed' | 'draft';
  postedDate: string;
}

export interface Candidate {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  experience: number;
  skills: string[];
  resumeUrl?: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  appliedDate: string;
}