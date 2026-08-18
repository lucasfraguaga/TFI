import { ArrowLeft, CheckCircle, XCircle, FileText, Database, BarChart3, FileCheck, Download } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface AuditoriaProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function Auditoria({ onNavigate, onGoBack, canGoBack }: AuditoriaProps) {
  // Simulación de chequeo de integridad de datos
  const dataIntegrityStatus = true;

  const auditModules = [
    { id: 17, name: 'Libro de Campo Digital', icon: FileText, enabled: dataIntegrityStatus },
    { id: 18, name: 'Gestión Operativa de Lotes', icon: Database, enabled: dataIntegrityStatus },
    { id: 19, name: 'Configurador de Reportes', icon: BarChart3, enabled: dataIntegrityStatus },
    { id: 20, name: 'Previsualización GlobalG.A.P.', icon: FileCheck, enabled: dataIntegrityStatus },
    { id: 21, name: 'Exportación Consolidada de Datos', icon: Download, enabled: dataIntegrityStatus },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Auditoría"
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header con botón Volver - Solo desktop */}
        <div className="mb-4 md:mb-6 lg:mb-8">
          <button
            onClick={() => onNavigate?.(3)}
            className="hidden md:flex items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors mb-3 md:mb-4"
          >
            <ArrowLeft className="size-4 md:size-5" />
            <span className="font-medium">Volver al Dashboard</span>
          </button>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">Módulo de Auditoría</h1>
          <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1">Control de integridad de datos y acceso a sistemas de trazabilidad</p>
        </div>

        {/* Indicador de Estado Central - Badge Circular */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-4 md:p-6 lg:p-8 mb-4 md:mb-6 lg:mb-8 text-center">
          <div className="flex flex-col items-center gap-3 md:gap-4">
            <div className={`size-20 md:size-24 lg:size-32 rounded-full flex items-center justify-center ${
              dataIntegrityStatus
                ? 'bg-green-100 border-4 border-green-500 shadow-lg shadow-green-500/50'
                : 'bg-red-100 border-4 border-red-500 shadow-lg shadow-red-500/50'
            }`}>
              {dataIntegrityStatus ? (
                <CheckCircle className="size-10 md:size-12 lg:size-16 text-green-600" />
              ) : (
                <XCircle className="size-10 md:size-12 lg:size-16 text-red-600" />
              )}
            </div>
            <div>
              <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900">
                {dataIntegrityStatus ? 'Sistema Verificado' : 'Verificación Fallida'}
              </h2>
              <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1">
                {dataIntegrityStatus
                  ? 'La integridad de datos ha sido confirmada. Módulos de auditoría habilitados.'
                  : 'Se detectaron inconsistencias. Módulos de auditoría bloqueados.'}
              </p>
            </div>
          </div>
        </div>

        {/* Menú de Navegación a Módulos de Auditoría */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
          <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4">Módulos de Trazabilidad y Certificación</h2>
          <div className="space-y-2 md:space-y-3">
            {auditModules.map((module) => {
              const IconComponent = module.icon;
              return (
                <button
                  key={module.id}
                  onClick={() => module.enabled && onNavigate?.(module.id)}
                  disabled={!module.enabled}
                  className={`w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg border-2 transition-all ${
                    module.enabled
                      ? 'border-green-200 bg-green-50 hover:bg-green-100 hover:border-green-300 cursor-pointer'
                      : 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className={`p-2 md:p-3 rounded-lg ${
                    module.enabled ? 'bg-green-200' : 'bg-gray-300'
                  }`}>
                    <IconComponent className={`size-4 md:size-5 lg:size-6 ${
                      module.enabled ? 'text-green-700' : 'text-gray-500'
                    }`} />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className={`font-semibold text-sm md:text-base ${
                      module.enabled ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {module.name}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600">
                      {module.enabled ? 'Disponible' : 'Requiere verificación de integridad'}
                    </p>
                  </div>
                  {module.enabled && (
                    <div className="text-green-600">
                      <svg className="size-4 md:size-5 lg:size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Información Adicional */}
        <div className="mt-4 md:mt-6 bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4">
          <p className="text-xs md:text-sm text-blue-900">
            <strong>Nota:</strong> Este módulo actúa como punto de control central para la certificación GlobalG.A.P.
            Los subsistemas de auditoría solo estarán disponibles cuando el sistema confirme la integridad de los datos almacenados.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
