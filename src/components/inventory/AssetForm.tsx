import React, { useState, useEffect } from 'react';
import { Asset } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface AssetFormProps {
  asset?: Asset;
  onSubmit: (data: Omit<Asset, 'id'>) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

export const AssetForm: React.FC<AssetFormProps> = ({
  asset,
  onSubmit,
  onCancel,
  loading,
}) => {
  const [formData, setFormData] = useState<Omit<Asset, 'id'>>({
    NOMBRE_DEL_ACTIVO: '',
    DESCRIPCION: '',
    TIPO_DE_ACTIVO: '',
    MEDIO_DE_CONSERVACIÓN: '',
    FORMATO: '',
    IDIOMA: '',
    PROCESO: '',
    DUEÑO_DE_ACTIVO: '',
    TIPO_DE_DATOS_PERSONALES: '',
    FINALIDAD_DE_LA_RECOLECCIÓN: '',
    CONFIDENCIALIDAD: '',
    INTEGRIDAD: '',
    DISPONIBILIDAD: '',
    CRITICIDAD_TOTAL_DEL_ACTIVO: '',
    INFORMACIÓN_PUBLICADA_O_DISPONIBLE: '',
    LUGAR_DE_CONSULTA: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (asset) {
      const { id, ...assetData } = asset;
      setFormData(assetData);
    }
  }, [asset]);

  const tipoActivoOptions = [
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
    { value: 'Bajo', label: 'Bajo' },
    { value: 'Medio', label: 'Medio' },
    { value: 'Alto', label: 'Alto' },
    { value: 'Alta', label: 'Alta' },
    { value: 'Crítico', label: 'Crítico' },
  ];

  const idiomaOptions = [
    { value: 'Español', label: 'Español' },
    { value: 'Inglés', label: 'Inglés' },
    { value: 'Alemán', label: 'Alemán' },
  ];

  const medioConservacionOptions = [
    { value: 'Digital', label: 'Digital' },
    { value: 'Físico', label: 'Físico' },
    { value: 'Híbrido', label: 'Híbrido' },
    { value: 'Cloud', label: 'Cloud' },
    { value: 'Local', label: 'Local' },
  ];

  const formatoOptions = [
    { value: 'Base de datos', label: 'Base de datos' },
    { value: 'Documento gráfico', label: 'Documento gráfico' },
    { value: 'Documento gráfico / Texto', label: 'Documento gráfico / Texto' },
    { value: 'Hoja de cálculo', label: 'Hoja de cálculo' },
    { value: 'Otro', label: 'Otro' },
    { value: 'Papel', label: 'Papel' },
    { value: 'PDF', label: 'PDF' },
    { value: 'Presentación', label: 'Presentación' },
    { value: 'Texto', label: 'Texto' },
    { value: 'Texto / Documento gráfico', label: 'Texto / Documento gráfico' },
    { value: 'Video', label: 'Video' },
    { value: 'Virtual Machine', label: 'Virtual Machine' },
    { value: 'Web', label: 'Web' },
  ];

  const confidencialidadOptions = [
    { value: 'Alta', label: 'Alta' },
    { value: 'Información Pública', label: 'Información Pública' },
    { value: 'Información Pública Clasificada', label: 'Información Pública Clasificada' },
    { value: 'Información Pública Reservada', label: 'Información Pública Reservada' },
  ];

  const tipoDatosPersonalesOptions = [
    { value: 'Dato personal privado', label: 'Dato personal privado' },
    { value: 'Dato personal público', label: 'Dato personal público' },
    { value: 'Dato personal público privado', label: 'Dato personal público privado' },
    { value: 'Dato personal público y Dato personal privado', label: 'Dato personal público y Dato personal privado' },
    { value: 'Dato semiprivado', label: 'Dato semiprivado' },
    { value: 'Ninguno', label: 'Ninguno' },
  ];

  const informacionPublicadaOptions = [
    { value: 'Disponible', label: 'Disponible' },
    { value: 'Pública', label: 'Pública' },
    { value: 'Privada', label: 'Privada' },
    { value: 'Confidencial', label: 'Confidencial' },
    { value: 'Restringida', label: 'Restringida' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.NOMBRE_DEL_ACTIVO.trim()) {
      newErrors.NOMBRE_DEL_ACTIVO = 'El nombre del activo es requerido';
    }
    
    if (!formData.DESCRIPCION.trim()) {
      newErrors.DESCRIPCION = 'La descripción es requerida';
    }
    
    if (!formData.TIPO_DE_ACTIVO) {
      newErrors.TIPO_DE_ACTIVO = 'El tipo de activo es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await onSubmit(formData);
    } catch (error) {
      // Error handling is done in the parent component
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Input
            label="Nombre del Activo *"
            name="NOMBRE_DEL_ACTIVO"
            value={formData.NOMBRE_DEL_ACTIVO}
            onChange={handleChange}
            error={errors.NOMBRE_DEL_ACTIVO}
            placeholder="Ingresa el nombre del activo"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción *
          </label>
          <textarea
            name="DESCRIPCION"
            value={formData.DESCRIPCION}
            onChange={handleChange}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Describe el activo en detalle"
          />
          {errors.DESCRIPCION && (
            <p className="mt-1 text-sm text-red-600">{errors.DESCRIPCION}</p>
          )}
        </div>

        <Select
          label="Tipo de Activo *"
          name="TIPO_DE_ACTIVO"
          value={formData.TIPO_DE_ACTIVO}
          onChange={handleChange}
          options={tipoActivoOptions}
          error={errors.TIPO_DE_ACTIVO}
          placeholder="Selecciona el tipo"
        />

        <Select
          label="Medio de Conservación"
          name="MEDIO_DE_CONSERVACIÓN"
          value={formData.MEDIO_DE_CONSERVACIÓN}
          onChange={handleChange}
          options={medioConservacionOptions}
          placeholder="Selecciona el medio"
        />

        <Select
          label="Formato"
          name="FORMATO"
          value={formData.FORMATO}
          onChange={handleChange}
          options={formatoOptions}
          placeholder="Selecciona el formato"
        />

        <Select
          label="Idioma"
          name="IDIOMA"
          value={formData.IDIOMA}
          onChange={handleChange}
          options={idiomaOptions}
          placeholder="Selecciona el idioma"
        />

        <Input
          label="Proceso"
          name="PROCESO"
          value={formData.PROCESO}
          onChange={handleChange}
          placeholder="Proceso al que pertenece"
        />

        <Input
          label="Dueño del Activo"
          name="DUEÑO_DE_ACTIVO"
          value={formData.DUEÑO_DE_ACTIVO}
          onChange={handleChange}
          placeholder="Responsable del activo"
        />

        <Select
          label="Tipo de Datos Personales"
          name="TIPO_DE_DATOS_PERSONALES"
          value={formData.TIPO_DE_DATOS_PERSONALES}
          onChange={handleChange}
          options={tipoDatosPersonalesOptions}
          placeholder="Selecciona el tipo"
        />

        <Input
          label="Finalidad de la Recolección"
          name="FINALIDAD_DE_LA_RECOLECCIÓN"
          value={formData.FINALIDAD_DE_LA_RECOLECCIÓN}
          onChange={handleChange}
          placeholder="Propósito de la recolección"
        />

        <Select
          label="Confidencialidad"
          name="CONFIDENCIALIDAD"
          value={formData.CONFIDENCIALIDAD}
          onChange={handleChange}
          options={confidencialidadOptions}
          placeholder="Nivel de confidencialidad"
        />

        <Select
          label="Integridad"
          name="INTEGRIDAD"
          value={formData.INTEGRIDAD}
          onChange={handleChange}
          options={nivelOptions}
          placeholder="Nivel de integridad"
        />

        <Select
          label="Disponibilidad"
          name="DISPONIBILIDAD"
          value={formData.DISPONIBILIDAD}
          onChange={handleChange}
          options={nivelOptions}
          placeholder="Nivel de disponibilidad"
        />

        <Select
          label="Criticidad Total del Activo"
          name="CRITICIDAD_TOTAL_DEL_ACTIVO"
          value={formData.CRITICIDAD_TOTAL_DEL_ACTIVO}
          onChange={handleChange}
          options={nivelOptions}
          placeholder="Nivel de criticidad"
        />

        <Select
          label="Información Publicada o Disponible"
          name="INFORMACIÓN_PUBLICADA_O_DISPONIBLE"
          value={formData.INFORMACIÓN_PUBLICADA_O_DISPONIBLE}
          onChange={handleChange}
          options={informacionPublicadaOptions}
          placeholder="Selecciona el nivel"
        />

        <Input
          label="Lugar de Consulta"
          name="LUGAR_DE_CONSULTA"
          value={formData.LUGAR_DE_CONSULTA}
          onChange={handleChange}
          placeholder="Donde se puede consultar"
        />
      </div>

      <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" loading={loading}>
          {asset ? 'Actualizar' : 'Crear'} Activo
        </Button>
      </div>
    </form>
  );
};