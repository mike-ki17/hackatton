import { Asset, User, ApiResponse, PaginatedResponse } from '../types';

// Use proxy in development, direct URL in production
// If Vite proxy doesn't work, you can use: 'http://localhost:3001/api'
const API_BASE_URL = import.meta.env.DEV ? '/api' : 'https://inventoryapp.usbtopia.usbbog.edu.co';

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('Making API request to:', url);
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...options.headers,
        },
        mode: 'cors',
        credentials: 'omit',
        ...options,
      });

      console.log('API Response status:', response.status);
      console.log('API Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('API Response data:', data);
      return { data, success: true };
    } catch (error) {
      console.error('API Request Error:', error);
      return { error: (error as Error).message, success: false };
    }
  }

  // Asset API methods
  async getAssets(params?: {
    page?: number;
    limit?: number;
    search?: string;
    filters?: Record<string, string>;
  }): Promise<ApiResponse<PaginatedResponse<Asset>>> {
    const searchParams = new URLSearchParams();
    
    // Si no se especifica límite, solicitar un número muy alto para obtener todos los registros
    const limit = params?.limit || 10000;
    searchParams.append('limit', limit.toString());
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
    }

    console.log('🔍 Parámetros de la API:', searchParams.toString());
    const response = await this.request<Asset[]>(`/inventario/?${searchParams}`);
    
    if (response.success && response.data) {
      // Transform the direct array response into a paginated response
      const paginatedResponse: PaginatedResponse<Asset> = {
        data: response.data,
        total: response.data.length,
        page: params?.page || 1,
        limit: params?.limit || response.data.length,
        totalPages: 1
      };
      return { data: paginatedResponse, success: true };
    }
    
    return { error: response.error, success: false };
  }

  async getAsset(id: string): Promise<ApiResponse<Asset>> {
    return this.request<Asset>(`/inventario/${id}/`);
  }

  async createAsset(asset: Omit<Asset, 'id'>): Promise<ApiResponse<Asset>> {
    return this.request<Asset>('/inventario/', {
      method: 'POST',
      body: JSON.stringify(asset),
    });
  }

  async updateAsset(id: string, asset: Partial<Asset>): Promise<ApiResponse<Asset>> {
    return this.request<Asset>(`/inventario/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(asset),
    });
  }

  async deleteAsset(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/inventario/${id}/`, {
      method: 'DELETE',
    });
  }

  // User API methods (for admin functionality)
  async getUsers(): Promise<ApiResponse<User[]>> {
    // Mock implementation - replace with actual API call
    const mockUsers: User[] = [
      {
        id: '1',
        email: 'admin@company.com',
        full_name: 'System Administrator',
        role: 'admin',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '2',
        email: 'user@company.com',
        full_name: 'Regular User',
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
    
    return { data: mockUsers, success: true };
  }

  async createUser(user: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<User>> {
    // Mock implementation
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    return { data: newUser, success: true };
  }

  async updateUser(id: string, user: Partial<User>): Promise<ApiResponse<User>> {
    // Mock implementation
    const updatedUser: User = {
      id,
      email: user.email || '',
      full_name: user.full_name || '',
      role: user.role || 'user',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    return { data: updatedUser, success: true };
  }

  async deleteUser(_id: string): Promise<ApiResponse<void>> {
    // Mock implementation
    return { success: true };
  }
}

export const apiService = new ApiService();