import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface UserSalary {
  id?: number;
  name: string;
  email: string;
  salary_local: number;
  salary_euros?: number;
  commission: number;
  displayed_salary?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  errors?: Record<string, string[]>;
}

export const userSalaryApi = {
  // Get all user salaries
  getAll: async (): Promise<ApiResponse<UserSalary[]>> => {
    const response = await api.get('/user-salaries');
    return response.data;
  },

  // Create or update user salary
  create: async (data: Omit<UserSalary, 'id' | 'displayed_salary' | 'created_at' | 'updated_at'>): Promise<ApiResponse<UserSalary>> => {
    const response = await api.post('/user-salaries', data);
    return response.data;
  },

  // Get single user salary
  getById: async (id: number): Promise<ApiResponse<UserSalary>> => {
    const response = await api.get(`/user-salaries/${id}`);
    return response.data;
  },

  // Update user salary
  update: async (id: number, data: Partial<UserSalary>): Promise<ApiResponse<UserSalary>> => {
    const response = await api.put(`/user-salaries/${id}`, data);
    return response.data;
  },

  // Delete user salary
  delete: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/user-salaries/${id}`);
    return response.data;
  },
};

export default api; 