import React from 'react';
import { Asset } from '../../types';

interface AssetDetailProps {
  asset: Asset;
  onClose: () => void;
}

export const AssetDetail: React.FC<AssetDetailProps> = ({ asset }) => {
  const fields = [
    { key: 'NOMBRE_DEL_ACTIVO', label: 'Nombre del Activo' },
    { key: 'DESCRIPCION', label: 'Descripción' },
    { key: 'TIPO_DE_ACTIVO', label: 'Tipo de Activo' },
    { key: 'MEDIO_DE_CONSERVACIÓN', label: 'Medio de Conservación' },
    { key: 'FORMATO', label: 'Formato' },
    { key: 'IDIOMA', label: 'Idioma' },
    { key: 'PROCESO', label: 'Proceso' },
    { key: 'DUEÑO_DE_ACTIVO', label: 'Dueño del Activo' },
    { key: 'TIPO_DE_DATOS_PERSONALES', label: 'Tipo de Datos Personales' },
    { key: 'FINALIDAD_DE_LA_RECOLECCIÓN', label: 'Finalidad de la Recolección' },
    { key: 'CONFIDENCIALIDAD', label: 'Confidencialidad' },
    { key: 'INTEGRIDAD', label: 'Integridad' },
    { key: 'DISPONIBILIDAD', label: 'Disponibilidad' },
    { key: 'CRITICIDAD_TOTAL_DEL_ACTIVO', label: 'Criticidad Total del Activo' },
    { key: 'INFORMACIÓN_PUBLICADA_O_DISPONIBLE', label: 'Información Publicada o Disponible' },
    { key: 'LUGAR_DE_CONSULTA', label: 'Lugar de Consulta' },
  ];

  const getLevelColor = (value: string, field: string) => {
    if (field === 'CONFIDENCIALIDAD') {
      switch (value) {
        case 'Alta':
          return 'bg-red-200 text-red-900 border border-red-300';
        case 'Información Pública Reservada':
          return 'bg-red-100 text-red-800';
        case 'Información Pública Clasificada':
          return 'bg-yellow-100 text-yellow-800';
        case 'Información Pública':
          return 'bg-green-100 text-green-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    } else {
      // Para INTEGRIDAD, DISPONIBILIDAD, CRITICIDAD_TOTAL_DEL_ACTIVO
      switch (value?.toLowerCase()) {
        case 'crítico':
          return 'bg-red-200 text-red-900 border border-red-300';
        case 'alto':
        case 'alta':
          return 'bg-red-100 text-red-800';
        case 'medio':
          return 'bg-yellow-100 text-yellow-800';
        case 'bajo':
          return 'bg-green-100 text-green-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    }
  };

  const isLevelField = (key: string) => {
    return ['CONFIDENCIALIDAD', 'INTEGRIDAD', 'DISPONIBILIDAD', 'CRITICIDAD_TOTAL_DEL_ACTIVO'].includes(key);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {/* <h2 className="text-xl font-semibold text-gray-900">Detalle del Activo</h2> */}
        {/* <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button> */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map(({ key, label }) => {
          const value = asset[key as keyof Asset] as string;
          
          if (!value) return null;

          return (
            <div key={key} className="space-y-2">
              <dt className="text-sm font-medium text-gray-500">{label}</dt>
              <dd className="text-sm text-gray-900">
                {isLevelField(key) ? (
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(value, key)}`}>
                    {value}
                  </span>
                ) : key === 'TIPO_DE_ACTIVO' ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {value}
                  </span>
                ) : key === 'DESCRIPCION' ? (
                  <p className="text-sm text-gray-900 leading-relaxed">{value}</p>
                ) : (
                  <span>{value}</span>
                )}
              </dd>
            </div>
          );
        })}
      </div>
    </div>
  );
};