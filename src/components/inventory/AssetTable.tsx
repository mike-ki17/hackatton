import React from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import { Asset } from '../../types';
import { Button } from '../ui/Button';

interface AssetTableProps {
  assets: Asset[];
  loading: boolean;
  onView: (asset: Asset) => void;
  onEdit: (asset: Asset) => void;
  onDelete: (asset: Asset) => void;
}

export const AssetTable: React.FC<AssetTableProps> = ({
  assets,
  loading,
  onView,
  onEdit,
  onDelete,
}) => {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-t border-gray-200 bg-gray-50"></div>
          ))}
        </div>
      </div>
    );
  }

  if (assets.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">No se encontraron activos.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nombre del Activo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Proceso
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Confidencialidad
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Criticidad
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider sticky right-0 bg-gray-50">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {assets.map((asset, index) => (
              <tr key={asset.id || index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {asset.NOMBRE_DEL_ACTIVO}
                  </div>
                  <div className="text-sm text-gray-500 max-w-xs truncate">
                    {asset.DESCRIPCION}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {asset.TIPO_DE_ACTIVO}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {asset.PROCESO}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    asset.CONFIDENCIALIDAD === 'Alta'
                      ? 'bg-red-200 text-red-900 border border-red-300'
                      : asset.CONFIDENCIALIDAD === 'Información Pública Reservada'
                      ? 'bg-red-100 text-red-800'
                      : asset.CONFIDENCIALIDAD === 'Información Pública Clasificada'
                      ? 'bg-yellow-100 text-yellow-800'
                      : asset.CONFIDENCIALIDAD === 'Información Pública'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {asset.CONFIDENCIALIDAD || 'No definido'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    asset.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Crítico'
                      ? 'bg-red-200 text-red-900 border border-red-300'
                      : asset.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Alto' 
                      ? 'bg-red-100 text-red-800'
                      : asset.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Alta'
                      ? 'bg-red-100 text-red-800'
                      : asset.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Medio'
                      ? 'bg-yellow-100 text-yellow-800'
                      : asset.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Bajo'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {asset.CRITICIDAD_TOTAL_DEL_ACTIVO || 'No definido'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium sticky right-0 bg-white hover:bg-gray-50 transition-colors border-l border-gray-200">
                  <div className="flex justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onView(asset)}
                      title="Ver detalles"
                      className="hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(asset)}
                      title="Editar activo"
                      className="hover:bg-yellow-50 hover:text-yellow-600"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(asset)}
                      title="Eliminar activo"
                      className="hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};