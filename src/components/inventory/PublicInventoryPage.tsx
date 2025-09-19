import React, { useState, useEffect } from 'react';
import { Search, Download } from 'lucide-react';
import { Asset } from '../../types';
import { apiService } from '../../services/api';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { PublicAssetTable } from './PublicAssetTable';
import { AssetFilters } from './AssetFilters';
import { AssetDetail } from './AssetDetail';
import { Modal } from '../ui/Modal';
import { PublicHeader } from '../layout/PublicHeader';
import { PublicFooter } from '../layout/PublicFooter';
import { useToast } from '../../hooks/useToast';
import { exportFilteredAssetsToExcel } from '../../utils/exportToExcel';

export const PublicInventoryPage: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  
  const { showToast } = useToast();

  useEffect(() => {
    loadAssets();
  }, [searchTerm, filters]);

  const loadAssets = async () => {
    setLoading(true);
    console.log('🔄 Cargando activos públicos...');
    try {
      // Cargar todos los datos sin filtros - solicitar un número alto para obtener todos los registros
      const response = await apiService.getAssets({ limit: 10000 });

      console.log('📡 Respuesta de la API:', response);

      if (response.success && response.data) {
        console.log('✅ Datos recibidos:', response.data.data);
        console.log('📊 Total de activos cargados desde la API:', response.data.data.length);
        
        // Filtrar solo activos con información pública
        let publicAssets = response.data.data.filter(asset => 
          asset.CONFIDENCIALIDAD === 'Información Pública'
        );
        
        console.log('🔍 Activos públicos filtrados:', publicAssets.length);
        
        // Aplicar filtros en el frontend
        let filteredAssets = publicAssets;
        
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
        
        setAssets(filteredAssets);
        showToast(`Se cargaron ${filteredAssets.length} activos públicos (de ${publicAssets.length} total públicos)`, 'success');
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

  const handleViewAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsDetailModalOpen(true);
  };

  const handleExportToExcel = () => {
    try {
      exportFilteredAssetsToExcel(assets, filters, searchTerm, true);
      showToast(`Se exportaron ${assets.length} activos públicos a Excel`, 'success');
    } catch (error) {
      console.error('Error al exportar:', error);
      showToast('Error al exportar los datos a Excel', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Inventario Público de Activos</h1>
            <p className="mt-2 text-lg text-gray-600">
              Consulta los activos de información de acceso público
            </p>
            <div className="mt-4">
              <Button 
                onClick={handleExportToExcel}
                variant="secondary"
                disabled={assets.length === 0}
                className="inline-flex items-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar a Excel
              </Button>
            </div>
          </div>

          {/* Search and Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Buscar activos públicos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-blue-600">{assets.length}</div>
              <div className="text-sm text-gray-600">Activos Públicos</div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-green-600">
                {assets.filter(a => a.CRITICIDAD_TOTAL_DEL_ACTIVO === 'Bajo').length}
              </div>
              <div className="text-sm text-gray-600">Criticidad Baja</div>
            </div>
          </div>

          {/* Filters */}
          <AssetFilters
            filters={filters}
            onFilterChange={setFilters}
            onClearFilters={() => setFilters({})}
          />

          {/* Assets Table */}
          <PublicAssetTable
            assets={assets}
            loading={loading}
            onView={handleViewAsset}
          />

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
      </div>
      <PublicFooter />
    </div>
  );
};
