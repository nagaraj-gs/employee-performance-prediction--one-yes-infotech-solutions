// Mock API service for demonstration
// In a real application, these would be actual API calls

import type { Employee } from '../types/employee';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface AnalyticsMetrics {
  totalEmployees: number;
  avgPerformance: number;
  retentionRate: number;
  avgResponseTime: number;
}

interface AnalyticsPredictions {
  nextQuarterRevenue: number;
  growthRate: number;
  churnRisk: number;
  confidence: number;
}

export const employeeApi = {
  async getAll(): Promise<ApiResponse<Employee[]>> {
    await delay(500);
    const employees: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
    return { success: true, data: employees };
  },

  async create(employee: Omit<Employee, 'id'>): Promise<ApiResponse<Employee>> {
    await delay(300);
    try {
      const employees: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
      const newEmployee = { ...employee, id: Date.now() };
      employees.push(newEmployee);
      localStorage.setItem('employees', JSON.stringify(employees));
      return { success: true, data: newEmployee };
    } catch {
      return { success: false, error: 'Failed to create employee' };
    }
  },

  async update(id: number, updates: Partial<Employee>): Promise<ApiResponse<Employee>> {
    await delay(300);
    try {
      const employees: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
      const index = employees.findIndex(emp => emp.id === id);
      if (index === -1) {
        return { success: false, error: 'Employee not found' };
      }
      employees[index] = { ...employees[index], ...updates };
      localStorage.setItem('employees', JSON.stringify(employees));
      return { success: true, data: employees[index] };
    } catch {
      return { success: false, error: 'Failed to update employee' };
    }
  },

  async delete(id: number): Promise<ApiResponse<void>> {
    await delay(300);
    try {
      const employees: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
      const filtered = employees.filter(emp => emp.id !== id);
      localStorage.setItem('employees', JSON.stringify(filtered));
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to delete employee' };
    }
  }
};

export const analyticsApi = {
  async getMetrics(): Promise<ApiResponse<AnalyticsMetrics>> {
    await delay(800);
    return {
      success: true,
      data: {
        totalEmployees: 247,
        avgPerformance: 94,
        retentionRate: 96,
        avgResponseTime: 2.3
      }
    };
  },

  async getPredictions(): Promise<ApiResponse<AnalyticsPredictions>> {
    await delay(1000);
    return {
      success: true,
      data: {
        nextQuarterRevenue: 2400000,
        growthRate: 15.3,
        churnRisk: 2.8,
        confidence: 87
      }
    };
  }
};