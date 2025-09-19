import React, { useState, useEffect } from 'react';
import { Plus, Search, Download } from 'lucide-react';
import { Asset } from '../../types';
import { apiService } from '../../services/api';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { AssetTable } from './AssetTable';
import { AssetForm } from './AssetForm';
import { AssetFilters } from './AssetFilters';
import { AssetDetail } from './AssetDetail';
import { useToast } from '../../hooks/useToast';
import { exportFilteredAssetsToExcel } from '../../utils/exportToExcel';

export const InventoryPage: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  
  const { showToast } = useToast();

  useEffect(() => {
    loadAssets();
  }, [searchTerm, filters]);

  const loadAssets = async () => {
    setLoading(true);
    console.log('🔄 Cargando activos...');
    try {
      // Cargar todos los datos sin filtros - solicitar un número alto para obtener todos los registros
      const response = await apiService.getAssets({ limit: 10000 });

      console.log('📡 Respuesta de la API:', response);

      if (response.success && response.data) {
        console.log('✅ Datos recibidos:', response.data.data);
        console.log('📊 Total de activos cargados desde la API:', response.data.data.length);
        console.log('📊 Total reportado por la API:', response.data.total);
        
        // Log específico para confidencialidad y criticidad
        if (response.data.data.length > 0) {
          const firstAsset = response.data.data[0];
          const lastAsset = response.data.data[response.data.data.length - 1];
          console.log('🔍 Primer activo - ID:', firstAsset.id, 'Confidencialidad:', firstAsset.CONFIDENCIALIDAD);
          console.log('🔍 Último activo - ID:', lastAsset.id, 'Confidencialidad:', lastAsset.CONFIDENCIALIDAD);
          console.log('🔍 Primer activo completo:', firstAsset);
        }
        
        // Aplicar filtros en el frontend
        let filteredAssets = response.data.data;
        
        // Aplicar búsqueda por texto
        if (searchTerm) {
          filteredAssets = filteredAssets.filter(asset =>
            asset.NOMBRE_DEL_ACTIVO.toLowerCase().includes(searchTerm.toLowerCase()) ||
            asset.DESCRIPCION.toLowerCase().includes(searchTerm.toLowerCase()) ||
            asset.PROCESO.toLowerCase().includes(searchTerm.toLowerCase()) ||
            asset.DUEÑO_DE_ACTIVO.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        
        // Aplicar filtros específicos
        Object.entries(filters).forEach(([key, value]) => {
          if (value && value.trim() !== '') {
            filteredAssets = filteredAssets.filter(asset => {
              const assetValue = asset[key as keyof Asset] as string;
              if (!assetValue) return false;
              
              // Para campos de selección, usar comparación exacta
              const selectFields = [
                'TIPO_DE_ACTIVO', 'CONFIDENCIALIDAD', 'CRITICIDAD_TOTAL_DEL_ACTIVO',
                'INTEGRIDAD', 'DISPONIBILIDAD', 'TIPO_DE_DATOS_PERSONALES',
                'INFORMACIÓN_PUBLICADA_O_DISPONIBLE'
              ];
              
              if (selectFields.includes(key)) {
                return assetValue.toLowerCase() === value.toLowerCase();
              } else {
                // Para campos de texto libre, usar includes
                return assetValue.toLowerCase().includes(value.toLowerCase());
              }
            });
          }
        });
        
        console.log('🔍 Filtros aplicados:', filters);
        console.log('🔍 Resultados filtrados:', filteredAssets.length);
        
        // Debug específico para cada filtro
        Object.entries(filters).forEach(([key, value]) => {
          if (value && value.trim() !== '') {
            const matchingCount = response.data!.data.filter(asset => {
              const assetValue = asset[key as keyof Asset] as string;
              if (!assetValue) return false;
              
              const selectFields = [
                'TIPO_DE_ACTIVO', 'CONFIDENCIALIDAD', 'CRITICIDAD_TOTAL_DEL_ACTIVO',
                'INTEGRIDAD', 'DISPONIBILIDAD', 'TIPO_DE_DATOS_PERSONALES',
                'INFORMACIÓN_PUBLICADA_O_DISPONIBLE'
              ];
              
              if (selectFields.includes(key)) {
                return assetValue.toLowerCase() === value.toLowerCase();
              } else {
                return assetValue.toLowerCase().includes(value.toLowerCase());
              }
            }).length;
            
            console.log(`🔍 Filtro ${key}="${value}": ${matchingCount} coincidencias`);
          }
        });
        
        setAssets(filteredAssets);
        showToast(`Se cargaron ${filteredAssets.length} activos filtrados (de ${response.data.data.length} total en la API)`, 'success');
      } else {
        console.error('❌ Error en la respuesta:', response.error);
        showToast(response.error || 'Error al cargar los activos', 'error');
        setAssets([]);
      }
    } catch (error) {
      console.error('💥 Error en la carga:', error);
      showToast('Error al cargar los activos', 'error');
      setAssets([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAsset = async (assetData: Omit<Asset, 'id'>) => {
    setFormLoading(true);
    try {
      const response = await apiService.createAsset(assetData);
      
      if (response.success && response.data) {
        setAssets(prev => [...prev, response.data!]);
        setIsFormModalOpen(false);
        setSelectedAsset(null);
        showToast('Activo creado exitosamente', 'success');
      } else {
        showToast(response.error || 'Error al crear el activo', 'error');
      }
    } catch (error) {
      showToast('Error al crear el activo', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateAsset = async (assetData: Omit<Asset, 'id'>) => {
    if (!selectedAsset?.id) return;
    
    setFormLoading(true);
    try {
      const response = await apiService.updateAsset(selectedAsset.id, assetData);
      
      if (response.success && response.data) {
        setAssets(prev => prev.map(asset => 
          asset.id === selectedAsset.id ? response.data! : asset
        ));
        setIsFormModalOpen(false);
        setSelectedAsset(null);
        showToast('Activo actualizado exitosamente', 'success');
      } else {
        showToast(response.error || 'Error al actualizar el activo', 'error');
      }
    } catch (error) {
      showToast('Error al actualizar el activo', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteAsset = async (asset: Asset) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este activo?')) return;

    try {
      const response = await apiService.deleteAsset(asset.id!);
      
      if (response.success) {
        setAssets(prev => prev.filter(a => a.id !== asset.id));
        showToast('Activo eliminado exitosamente', 'success');
      } else {
        showToast(response.error || 'Error al eliminar el activo', 'error');
      }
    } catch (error) {
      showToast('Error al eliminar el activo', 'error');
    }
  };

  const handleViewAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsDetailModalOpen(true);
  };

  const handleEditAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsFormModalOpen(true);
  };

  const handleExportToExcel = () => {
    try {
      exportFilteredAssetsToExcel(assets, filters, searchTerm, false);
      showToast(`Se exportaron ${assets.length} activos a Excel`, 'success');
    } catch (error) {
      console.error('Error al exportar:', error);
      showToast('Error al exportar los datos a Excel', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventario de Activos</h1>
          <p className="mt-2 text-sm text-gray-600">
            Gestiona y controla todos los activos de información de la empresa
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={handleExportToExcel}
            variant="secondary"
            disabled={assets.length === 0}
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar Excel
          </Button>
          <Button onClick={() => setIsFormModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Activo
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Buscar activos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-blue-600">{assets.length}</div>
          <div className="text-sm text-gray-600">Total de Activos</div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-red-600">
            {assets.filter(a => a.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Alto').length}
          </div>
          <div className="text-sm text-gray-600">Criticidad Alta</div>
        </div>
      </div>

      {/* Filters */}
      <AssetFilters
        filters={filters}
        onFilterChange={setFilters}
        onClearFilters={() => setFilters({})}
      />

      {/* Assets Table */}
      <AssetTable
        assets={assets}
        loading={loading}
        onView={handleViewAsset}
        onEdit={handleEditAsset}
        onDelete={handleDeleteAsset}
      />

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setSelectedAsset(null);
        }}
        title={selectedAsset ? 'Editar Activo' : 'Nuevo Activo'}
        size="xl"
      >
        <AssetForm
          asset={selectedAsset || undefined}
          onSubmit={selectedAsset ? handleUpdateAsset : handleCreateAsset}
          onCancel={() => {
            setIsFormModalOpen(false);
            setSelectedAsset(null);
          }}
          loading={formLoading}
        />
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedAsset(null);
        }}
        title="Detalle del Activo"
        size="lg"
      >
        {selectedAsset && (
          <AssetDetail
            asset={selectedAsset}
            onClose={() => {
              setIsDetailModalOpen(false);
              setSelectedAsset(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
};