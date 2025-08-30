import apiClient from './client';
import { Employee } from '../types';

export const employeeAPI = {
  getAll: async (): Promise<Employee[]> => {
    const response = await apiClient.get('/employees');
    return response.data;
  },

  getById: async (id: string): Promise<Employee> => {
    const response = await apiClient.get(`/employees/${id}`);
    return response.data;
  },

  create: async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
    const response = await apiClient.post('/employees', employee);
    return response.data;
  },

  update: async (id: string, employee: Partial<Employee>): Promise<Employee> => {
    const response = await apiClient.put(`/employees/${id}`, employee);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/employees/${id}`);
  },

  search: async (query: string): Promise<Employee[]> => {
    const response = await apiClient.get(`/employees/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },
};