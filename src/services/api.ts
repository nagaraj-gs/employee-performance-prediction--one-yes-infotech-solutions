// Mock API service for demonstration
// In a real application, these would be actual API calls

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const employeeApi = {
  async getAll(): Promise<ApiResponse<any[]>> {
    await delay(500);
    const employees = JSON.parse(localStorage.getItem('employees') || '[]');
    return { success: true, data: employees };
  },

  async create(employee: any): Promise<ApiResponse<any>> {
    await delay(300);
    try {
      const employees = JSON.parse(localStorage.getItem('employees') || '[]');
      const newEmployee = { ...employee, id: Date.now() };
      employees.push(newEmployee);
      localStorage.setItem('employees', JSON.stringify(employees));
      return { success: true, data: newEmployee };
    } catch (error) {
      return { success: false, error: 'Failed to create employee' };
    }
  },

  async update(id: number, updates: any): Promise<ApiResponse<any>> {
    await delay(300);
    try {
      const employees = JSON.parse(localStorage.getItem('employees') || '[]');
      const index = employees.findIndex((emp: any) => emp.id === id);
      if (index === -1) {
        return { success: false, error: 'Employee not found' };
      }
      employees[index] = { ...employees[index], ...updates };
      localStorage.setItem('employees', JSON.stringify(employees));
      return { success: true, data: employees[index] };
    } catch (error) {
      return { success: false, error: 'Failed to update employee' };
    }
  },

  async delete(id: number): Promise<ApiResponse<void>> {
    await delay(300);
    try {
      const employees = JSON.parse(localStorage.getItem('employees') || '[]');
      const filtered = employees.filter((emp: any) => emp.id !== id);
      localStorage.setItem('employees', JSON.stringify(filtered));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete employee' };
    }
  }
};

export const analyticsApi = {
  async getMetrics(): Promise<ApiResponse<any>> {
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

  async getPredictions(): Promise<ApiResponse<any>> {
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