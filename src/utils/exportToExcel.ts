import * as XLSX from 'xlsx';
import { Asset } from '../types';

export interface ExportOptions {
  filename?: string;
  sheetName?: string;
  includeTimestamp?: boolean;
}

export const exportAssetsToExcel = (
  assets: Asset[], 
  options: ExportOptions = {}
): void => {
  if (!assets || assets.length === 0) {
    throw new Error('No hay datos para exportar');
  }

  // Validar que los activos tengan la estructura esperada
  if (!assets[0] || typeof assets[0] !== 'object') {
    throw new Error('Los datos no tienen el formato esperado');
  }

  const {
    filename = 'inventario_activos',
    sheetName = 'Activos',
    includeTimestamp = true
  } = options;

  // Preparar los datos para exportar
  const exportData = assets.map(asset => ({
    'ID': asset.id || '',
    'Nombre del Activo': asset.NOMBRE_DEL_ACTIVO || '',
    'Descripción': asset.DESCRIPCION || '',
    'Proceso': asset.PROCESO || '',
    'Dueño del Activo': asset.DUEÑO_DE_ACTIVO || '',
    'Tipo de Activo': asset.TIPO_DE_ACTIVO || '',
    'Confidencialidad': asset.CONFIDENCIALIDAD || '',
    'Criticidad Total': asset.CRITICIDAD_TOTAL_DEL_ACTIVO || '',
    'Integridad': asset.INTEGRIDAD || '',
    'Disponibilidad': asset.DISPONIBILIDAD || '',
    'Tipo de Datos Personales': asset.TIPO_DE_DATOS_PERSONALES || '',
    'Información Publicada': asset.INFORMACIÓN_PUBLICADA_O_DISPONIBLE || '',
    'Fecha de Creación': asset.created_at ? new Date(asset.created_at).toLocaleDateString('es-ES') : '',
    'Fecha de Actualización': asset.updated_at ? new Date(asset.updated_at).toLocaleDateString('es-ES') : ''
  }));

  // Crear un nuevo libro de trabajo
  const workbook = XLSX.utils.book_new();

  // Crear la hoja de trabajo
  const worksheet = XLSX.utils.json_to_sheet(exportData);

  // Ajustar el ancho de las columnas
  const columnWidths = [
    { wch: 8 },   // ID
    { wch: 30 },  // Nombre del Activo
    { wch: 40 },  // Descripción
    { wch: 20 },  // Proceso
    { wch: 25 },  // Dueño del Activo
    { wch: 20 },  // Tipo de Activo
    { wch: 20 },  // Confidencialidad
    { wch: 18 },  // Criticidad Total
    { wch: 15 },  // Integridad
    { wch: 15 },  // Disponibilidad
    { wch: 25 },  // Tipo de Datos Personales
    { wch: 25 },  // Información Publicada
    { wch: 15 },  // Fecha de Creación
    { wch: 15 }   // Fecha de Actualización
  ];
  
  worksheet['!cols'] = columnWidths;

  // Agregar la hoja al libro
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  // Generar el nombre del archivo con timestamp si se solicita
  const timestamp = includeTimestamp ? `_${new Date().toISOString().split('T')[0]}` : '';
  const finalFilename = `${filename}${timestamp}.xlsx`;

  // Descargar el archivo
  XLSX.writeFile(workbook, finalFilename);
};

export const exportFilteredAssetsToExcel = (
  assets: Asset[],
  filters: Record<string, string>,
  searchTerm: string,
  isPublicView: boolean = false
): void => {
  const viewType = isPublicView ? 'publicos' : 'filtrados';
  const timestamp = new Date().toISOString().split('T')[0];
  
  // Crear descripción de filtros aplicados
  const appliedFilters = Object.entries(filters)
    .filter(([_, value]) => value && value.trim() !== '')
    .map(([key, value]) => `${key}: ${value}`)
    .join(', ');
  
  const searchInfo = searchTerm ? `Búsqueda: "${searchTerm}"` : '';
  const filterInfo = appliedFilters ? `Filtros: ${appliedFilters}` : '';
  
  const description = [searchInfo, filterInfo].filter(Boolean).join(' | ');
  
  const filename = `inventario_activos_${viewType}_${timestamp}`;
  
  try {
    exportAssetsToExcel(assets, {
      filename,
      sheetName: `Activos ${isPublicView ? 'Públicos' : 'Filtrados'}`,
      includeTimestamp: false
    });
    
    // Mostrar información sobre la exportación
    console.log(`📊 Exportación completada:`, {
      archivo: `${filename}.xlsx`,
      registros: assets.length,
      descripcion: description || 'Sin filtros aplicados'
    });
    
  } catch (error) {
    console.error('❌ Error al exportar:', error);
    throw error;
  }
};
