import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { User, Settings, Shield, Database } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
        <p className="mt-2 text-sm text-gray-600">
          Administra las configuraciones del sistema y tu perfil
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Profile Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <User className="w-6 h-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Perfil</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-500">Nombre</label>
              <p className="text-sm text-gray-900">{user?.full_name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Email</label>
              <p className="text-sm text-gray-900">{user?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Rol</label>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                user?.role === 'admin' 
                  ? 'bg-purple-100 text-purple-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {user?.role === 'admin' ? 'Administrador' : 'Usuario'}
              </span>
            </div>
          </div>
        </div>

        {/* System Configuration */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <Settings className="w-6 h-6 text-gray-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Sistema</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-500">Versión</label>
              <p className="text-sm text-gray-900">AssetPro v1.0.0</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Estado API</label>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Conectado
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Última actualización</label>
              <p className="text-sm text-gray-900">{new Date().toLocaleDateString('es-ES')}</p>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <Shield className="w-6 h-6 text-green-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Seguridad</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-500">Autenticación</label>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Activa
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Sesiones activas</label>
              <p className="text-sm text-gray-900">1</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Último acceso</label>
              <p className="text-sm text-gray-900">{new Date().toLocaleString('es-ES')}</p>
            </div>
          </div>
        </div>

        {/* Database Configuration */}
        <div className="bg-white rounded-lg shadow p-6 md:col-span-2 lg:col-span-3">
          <div className="flex items-center mb-4">
            <Database className="w-6 h-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-medium text-gray-900">Configuración de Base de Datos</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500">Estado de conexión</label>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Conectado
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Total de activos</label>
              <p className="text-sm text-gray-900">150 registros</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Última sincronización</label>
              <p className="text-sm text-gray-900">{new Date().toLocaleString('es-ES')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <Database className="h-5 w-5 text-blue-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Información del Sistema
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Este sistema gestiona el inventario de activos de información siguiendo las mejores prácticas 
                de seguridad y cumplimiento normativo. Para más información sobre configuraciones avanzadas, 
                contacta al administrador del sistema.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};