import React from 'react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { X } from 'lucide-react';

interface AssetFiltersProps {
  filters: Record<string, string>;
  onFilterChange: (filters: Record<string, string>) => void;
  onClearFilters: () => void;
}

export const AssetFilters: React.FC<AssetFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
}) => {
  const handleFilterChange = (key: string, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const tipoActivoOptions = [
    { value: '', label: 'Todos los tipos' },
    { value: 'Aplicaciones', label: 'Aplicaciones' },
    { value: 'Datos', label: 'Datos' },
    { value: 'Hardware', label: 'Hardware' },
    { value: 'Hardware/Software', label: 'Hardware/Software' },
    { value: 'Información', label: 'Información' },
    { value: 'Información y Personal', label: 'Información y Personal' },
    { value: 'Instalaciones', label: 'Instalaciones' },
    { value: 'Intangibles', label: 'Intangibles' },
    { value: 'Servicios', label: 'Servicios' },
    { value: 'Software', label: 'Software' },
    { value: 'Texto', label: 'Texto' },
  ];

  const nivelOptions = [
    { value: '', label: 'Todos los niveles' },
    { value: 'Bajo', label: 'Bajo' },
    { value: 'Medio', label: 'Medio' },
    { value: 'Alto', label: 'Alto' },
    { value: 'Alta', label: 'Alta' },
    { value: 'Crítico', label: 'Crítico' },
  ];

  const confidencialidadOptions = [
    { value: '', label: 'Todas las confidencialidades' },
    { value: 'Alta', label: 'Alta' },
    { value: 'Información Pública', label: 'Información Pública' },
    { value: 'Información Pública Clasificada', label: 'Información Pública Clasificada' },
    { value: 'Información Pública Reservada', label: 'Información Pública Reservada' },
  ];

  const criticidadOptions = [
    { value: '', label: 'Todas las criticidades' },
    { value: 'Bajo', label: 'Bajo' },
    { value: 'Medio', label: 'Medio' },
    { value: 'Alto', label: 'Alto' },
    { value: 'Crítico', label: 'Crítico' },
  ];

  const tipoDatosPersonalesOptions = [
    { value: '', label: 'Todos los tipos' },
    { value: 'Dato personal privado', label: 'Dato personal privado' },
    { value: 'Dato personal público', label: 'Dato personal público' },
    { value: 'Dato personal público privado', label: 'Dato personal público privado' },
    { value: 'Dato personal público y Dato personal privado', label: 'Dato personal público y Dato personal privado' },
    { value: 'Dato semiprivado', label: 'Dato semiprivado' },
    { value: 'Ninguno', label: 'Ninguno' },
  ];

  const informacionPublicadaOptions = [
    { value: '', label: 'Todas las opciones' },
    { value: 'Disponible', label: 'Disponible' },
    { value: 'Pública', label: 'Pública' },
    { value: 'Privada', label: 'Privada' },
    { value: 'Confidencial', label: 'Confidencial' },
    { value: 'Restringida', label: 'Restringida' },
  ];

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Filtros</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4 mr-1" />
            Limpiar filtros
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Tipo de Activo"
          value={filters.TIPO_DE_ACTIVO || ''}
          onChange={(e) => handleFilterChange('TIPO_DE_ACTIVO', e.target.value)}
          options={tipoActivoOptions}
        />

        <Input
          label="Proceso"
          value={filters.PROCESO || ''}
          onChange={(e) => handleFilterChange('PROCESO', e.target.value)}
          placeholder="Filtrar por proceso"
        />

        <Select
          label="Confidencialidad"
          value={filters.CONFIDENCIALIDAD || ''}
          onChange={(e) => handleFilterChange('CONFIDENCIALIDAD', e.target.value)}
          options={confidencialidadOptions}
        />

        <Select
          label="Criticidad"
          value={filters.CRITICIDAD_TOTAL_DEL_ACTIVO || ''}
          onChange={(e) => handleFilterChange('CRITICIDAD_TOTAL_DEL_ACTIVO', e.target.value)}
          options={criticidadOptions}
        />

        <Input
          label="Dueño del Activo"
          value={filters.DUEÑO_DE_ACTIVO || ''}
          onChange={(e) => handleFilterChange('DUEÑO_DE_ACTIVO', e.target.value)}
          placeholder="Filtrar por dueño"
        />

        <Select
          label="Integridad"
          value={filters.INTEGRIDAD || ''}
          onChange={(e) => handleFilterChange('INTEGRIDAD', e.target.value)}
          options={nivelOptions}
        />

        <Select
          label="Disponibilidad"
          value={filters.DISPONIBILIDAD || ''}
          onChange={(e) => handleFilterChange('DISPONIBILIDAD', e.target.value)}
          options={nivelOptions}
        />

        <Input
          label="Idioma"
          value={filters.IDIOMA || ''}
          onChange={(e) => handleFilterChange('IDIOMA', e.target.value)}
          placeholder="Filtrar por idioma"
        />

        <Select
          label="Tipo de Datos Personales"
          value={filters.TIPO_DE_DATOS_PERSONALES || ''}
          onChange={(e) => handleFilterChange('TIPO_DE_DATOS_PERSONALES', e.target.value)}
          options={tipoDatosPersonalesOptions}
        />

        <Select
          label="Información Publicada"
          value={filters.INFORMACIÓN_PUBLICADA_O_DISPONIBLE || ''}
          onChange={(e) => handleFilterChange('INFORMACIÓN_PUBLICADA_O_DISPONIBLE', e.target.value)}
          options={informacionPublicadaOptions}
        />
      </div>
    </div>
  );
};