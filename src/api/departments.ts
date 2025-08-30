import apiClient from './client';
import { Department } from '../types';

export const departmentAPI = {
  getAll: async (): Promise<Department[]> => {
    const response = await apiClient.get('/departments');
    return response.data;
  },

  getById: async (id: string): Promise<Department> => {
    const response = await apiClient.get(`/departments/${id}`);
    return response.data;
  },

  create: async (department: Omit<Department, 'id'>): Promise<Department> => {
    const response = await apiClient.post('/departments', department);
    return response.data;
  },

  update: async (id: string, department: Partial<Department>): Promise<Department> => {
    const response = await apiClient.put(`/departments/${id}`, department);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/departments/${id}`);
  },
};