import { Download, Database, FileSpreadsheet, FileJson, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface ExportacionDatosProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function ExportacionDatos({ onNavigate, onGoBack, canGoBack }: ExportacionDatosProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(22)}
        showBackButton={true}
        title="Exportación Datos"
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(22)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Exportación de Datos para Investigación</h1>
        <p className="text-xs md:text-sm lg:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8">Panel de descarga de datasets en formato CSV/Excel para análisis avanzado o fines académicos</p>

        <div className="flex flex-col md:flex-row gap-2 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8">
          <div className="flex-1 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
              <Database className="size-6 md:size-8 lg:size-10 text-green-600" />
              <div>
                <p className="text-2xl md:text-3xl font-bold text-green-900">2.8M</p>
                <p className="text-xs md:text-sm text-green-700">Registros Disponibles</p>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
              <FileSpreadsheet className="size-6 md:size-8 lg:size-10 text-blue-600" />
              <div>
                <p className="text-2xl md:text-3xl font-bold text-blue-900">15</p>
                <p className="text-xs md:text-sm text-blue-700">Datasets Configurados</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-8 mb-4 md:mb-6">
          <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4 lg:mb-6">Configurar Exportación Personalizada</h2>

          <div className="space-y-3 md:space-y-4 lg:space-y-6">
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 lg:gap-6">
              <div className="flex-1">
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Tipo de Datos</label>
                <select className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base">
                  <option>Telemetría Ambiental</option>
                  <option>Libro de Campo Digital</option>
                  <option>Alertas del Sistema</option>
                  <option>Predicciones de Machine Learning</option>
                  <option>Estado de Nodos</option>
                  <option>Datos Completos (Todo)</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Formato de Salida</label>
                <select className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base">
                  <option>CSV (Comma Separated Values)</option>
                  <option>Excel (.xlsx)</option>
                  <option>JSON</option>
                  <option>SQL Dump</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Fecha de Inicio</label>
                <input type="date" defaultValue="2026-03-01" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base" />
              </div>

              <div className="flex-1">
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Fecha de Fin</label>
                <input type="date" defaultValue="2026-04-26" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base" />
              </div>
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Filtrar por Lote</label>
              <select multiple className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg h-32 text-sm md:text-base" defaultValue={["Todos los lotes"]}>
                <option>Todos los lotes</option>
                <option>LOTE-2026-A-001 - Purple Haze</option>
                <option>LOTE-2026-B-002 - OG Kush</option>
                <option>LOTE-2026-C-003 - White Widow</option>
                <option>LOTE-2026-D-004 - Northern Lights</option>
                <option>LOTE-2026-E-005 - Sour Diesel</option>
              </select>
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2 md:mb-3">Opciones Avanzadas</label>
              <div className="space-y-2">
                <label className="flex items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <input type="checkbox" defaultChecked className="size-4 md:size-5 text-green-600 rounded" />
                  <span className="ml-3 text-sm md:text-base text-gray-900">Incluir metadatos de sensores</span>
                </label>
                <label className="flex items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <input type="checkbox" defaultChecked className="size-4 md:size-5 text-green-600 rounded" />
                  <span className="ml-3 text-sm md:text-base text-gray-900">Anonimizar datos personales</span>
                </label>
                <label className="flex items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <input type="checkbox" className="size-4 md:size-5 text-green-600 rounded" />
                  <span className="ml-3 text-sm md:text-base text-gray-900">Incluir datos calculados (VPD, índices derivados)</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-end gap-2 md:gap-3 lg:gap-4 pt-3 md:pt-4 lg:pt-6 border-t">
              <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 border border-gray-300 rounded-lg text-sm md:text-base text-gray-700 hover:bg-gray-50">
                Vista Previa
              </button>
              <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 text-sm md:text-base">
                <Download className="size-4 md:size-5" />
                Generar y Descargar
              </button>
            </div>
          </div>
        </div>

        {/* Datasets Predefinidos */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-8">
          <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4 lg:mb-6">Datasets Predefinidos</h2>
          <div className="flex flex-wrap gap-2 md:gap-4">
            {[
              { nombre: 'Telemetría Completa - Último Mes', tamaño: '145 MB', registros: '892,341', formato: 'CSV' },
              { nombre: 'Análisis de Temperatura y Humedad', tamaño: '58 MB', registros: '356,128', formato: 'Excel' },
              { nombre: 'Libro de Campo - Todas las Intervenciones', tamaño: '2.3 MB', registros: '1,847', formato: 'CSV' },
              { nombre: 'Predicciones ML - Histórico', tamaño: '12 MB', registros: '8,234', formato: 'JSON' },
            ].map((dataset, idx) => (
              <div key={idx} className="flex-1 min-w-[calc(50%-4px)] md:min-w-0 p-3 md:p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-2 md:mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm md:text-base text-gray-900">{dataset.nombre}</h3>
                    <p className="text-xs md:text-sm text-gray-600 mt-1">{dataset.registros} registros · {dataset.tamaño}</p>
                  </div>
                  <FileJson className="size-4 md:size-5 lg:size-6 text-gray-400" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">{dataset.formato}</span>
                  <button className="text-xs md:text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1">
                    <Download className="size-4" />
                    Descargar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 md:mt-6 bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4">
          <p className="text-xs md:text-sm text-blue-900">
            <strong>Nota:</strong> Los datos exportados mantienen la trazabilidad completa y pueden ser utilizados
            para investigación científica, análisis estadístico avanzado, o auditorías externas.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
