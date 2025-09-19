export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id?: string;
  NOMBRE_DEL_ACTIVO: string;
  DESCRIPCION: string;
  TIPO_DE_ACTIVO: string;
  MEDIO_DE_CONSERVACIÓN: string;
  FORMATO: string;
  IDIOMA: string;
  PROCESO: string;
  DUEÑO_DE_ACTIVO: string;
  TIPO_DE_DATOS_PERSONALES: string;
  FINALIDAD_DE_LA_RECOLECCIÓN: string;
  CONFIDENCIALIDAD: string;
  INTEGRIDAD: string;
  DISPONIBILIDAD: string;
  CRITICIDAD_TOTAL_DEL_ACTIVO: string;
  INFORMACIÓN_PUBLICADA_O_DISPONIBLE: string;
  LUGAR_DE_CONSULTA: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string, role?: 'admin' | 'user') => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}