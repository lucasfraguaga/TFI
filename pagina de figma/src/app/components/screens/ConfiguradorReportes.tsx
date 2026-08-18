import { Filter, FileText, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface ConfiguradorReportesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function ConfiguradorReportes({ onNavigate, onGoBack, canGoBack }: ConfiguradorReportesProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(22)}
        showBackButton={true}
        title="Configurador Reportes"
        onMenuToggle={() => onNavigate?.(4)}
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

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 md:mb-2 leading-relaxed">Configurador de Reportes de Auditoría</h1>
        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8 leading-relaxed break-words">Filtros de datos específicos según el requerimiento de la inspección</p>

        <div className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
          <div className="space-y-4 md:space-y-6 lg:space-y-8">
            <div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
                <Filter className="size-4 md:size-5 text-green-600" />
                Filtros de Contenido
              </h3>
              <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
                <div className="flex-1">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Tipo de Reporte</label>
                  <select className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]">
                    <option>GlobalGAP - Completo</option>
                    <option>GlobalGAP - Trazabilidad</option>
                    <option>GlobalGAP - Condiciones Ambientales</option>
                    <option>GlobalGAP - Intervenciones Manuales</option>
                    <option>Personalizado</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Lote(s) a Incluir</label>
                  <select multiple className="w-full px-3 py-2 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg h-20 md:h-24">
                    <option>Todos los lotes</option>
                    <option>LOTE-2026-A-001</option>
                    <option>LOTE-2026-B-002</option>
                    <option>LOTE-2026-C-003</option>
                    <option>LOTE-2026-D-004</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Fecha de Inicio</label>
                  <input type="date" defaultValue="2026-03-01" className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]" />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Date</span>
                </div>
                <div className="flex-1">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Fecha de Fin</label>
                  <input type="date" defaultValue="2026-04-26" className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]" />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Date</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Secciones a Incluir</h3>
              <div className="space-y-2 md:space-y-3">
                {[
                  { label: 'Datos de la Empresa y Registro REPROCANN', checked: true },
                  { label: 'Historial de Telemetría Ambiental', checked: true },
                  { label: 'Gráficos de Tendencias', checked: true },
                  { label: 'Alertas Generadas por el Sistema', checked: true },
                  { label: 'Libro de Campo Digital (Intervenciones Manuales)', checked: true },
                  { label: 'Análisis de Salud del Sustrato', checked: true },
                  { label: 'Recomendaciones de Machine Learning', checked: false },
                  { label: 'Estado y Calibración de Nodos', checked: true },
                ].map((seccion, idx) => (
                  <label key={idx} className="flex items-center p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={seccion.checked}
                      className="size-4 md:size-5 text-green-600 rounded"
                    />
                    <span className="ml-2 md:ml-3 text-sm md:text-base text-gray-900">{seccion.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Opciones Adicionales</h3>
              <div className="space-y-2 md:space-y-3">
                <label className="flex items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                  <input type="checkbox" defaultChecked className="size-4 md:size-5 text-green-600 rounded" />
                  <span className="ml-2 md:ml-3 text-sm md:text-base text-gray-900">Incluir Firma Digital</span>
                </label>
                <label className="flex items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                  <input type="checkbox" defaultChecked className="size-4 md:size-5 text-green-600 rounded" />
                  <span className="ml-2 md:ml-3 text-sm md:text-base text-gray-900">Agregar Anexos con Datos Crudos (CSV)</span>
                </label>
                <label className="flex items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                  <input type="checkbox" className="size-4 md:size-5 text-green-600 rounded" />
                  <span className="ml-2 md:ml-3 text-sm md:text-base text-gray-900">Incluir Fotografías del Cultivo</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-end gap-2 md:gap-3 lg:gap-4 pt-4 md:pt-6 border-t">
              <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                Cancelar
              </button>
              <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
                <FileText className="size-4 md:size-5" />
                Vista Previa del Reporte
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
