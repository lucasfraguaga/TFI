import { Bell, AlertTriangle, Info, CheckCircle2, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface CentroNotificacionesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function CentroNotificaciones({ onNavigate, onGoBack, canGoBack }: CentroNotificacionesProps) {
  const alertas = [
    { id: 1, tipo: 'crítico', titulo: 'Temperatura Alta Crítica', mensaje: 'Lote B ha alcanzado 32°C', timestamp: 'Hace 15 min', leida: false },
    { id: 2, tipo: 'advertencia', titulo: 'Humedad Baja', mensaje: 'Lote C por debajo del 45%', timestamp: 'Hace 1 hora', leida: false },
    { id: 3, tipo: 'info', titulo: 'Riego Completado', mensaje: 'Sistema de riego finalizó en Lote A', timestamp: 'Hace 2 horas', leida: true },
    { id: 4, tipo: 'crítico', titulo: 'Nodo Desconectado', mensaje: 'WM-008 sin respuesta', timestamp: 'Hace 3 horas', leida: true },
    { id: 5, tipo: 'advertencia', titulo: 'pH Fuera de Rango', mensaje: 'Lote E con pH 5.7', timestamp: 'Hace 4 horas', leida: true },
    { id: 6, tipo: 'info', titulo: 'Actualización de Firmware', mensaje: 'Firmware v2.3.2 disponible para 3 nodos', timestamp: 'Hace 5 horas', leida: true },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Notificaciones"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6 lg:mb-8">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Centro de Notificaciones</h1>
            <p className="text-gray-600 mt-1 text-xs md:text-sm lg:text-base leading-relaxed break-words">Registro histórico de eventos y alertas emitidas por el sistema</p>
          </div>
          <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm md:text-base flex items-center justify-center gap-2">
            Marcar todas como leídas
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-2 md:gap-4 lg:gap-6 mb-4 md:mb-6">
          <div className="flex-1 bg-red-50 border border-red-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="p-2 md:p-3 bg-red-100 rounded-lg">
                <AlertTriangle className="size-4 md:size-5 lg:size-6 text-red-600" />
              </div>
              <div>
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-red-900">2</p>
                <p className="text-xs md:text-sm text-red-700">Críticas</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-yellow-50 border border-yellow-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="p-2 md:p-3 bg-yellow-100 rounded-lg">
                <AlertTriangle className="size-4 md:size-5 lg:size-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-yellow-900">2</p>
                <p className="text-xs md:text-sm text-yellow-700">Advertencias</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="p-2 md:p-3 bg-blue-100 rounded-lg">
                <Info className="size-4 md:size-5 lg:size-6 text-blue-600" />
              </div>
              <div>
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-blue-900">2</p>
                <p className="text-xs md:text-sm text-blue-700">Informativas</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg">
          <div className="divide-y divide-gray-200">
            {alertas.map((alerta) => (
              <div key={alerta.id} className={`p-3 md:p-4 lg:p-6 hover:bg-gray-50 transition-colors ${!alerta.leida ? 'bg-blue-50/30' : ''}`}>
                <div className="flex items-start gap-3 md:gap-4">
                  <div className={`p-2 rounded-lg ${
                    alerta.tipo === 'crítico' ? 'bg-red-100' :
                    alerta.tipo === 'advertencia' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    {alerta.tipo === 'crítico' && <AlertTriangle className="size-4 md:size-5 lg:size-6 text-red-600" />}
                    {alerta.tipo === 'advertencia' && <AlertTriangle className="size-4 md:size-5 lg:size-6 text-yellow-600" />}
                    {alerta.tipo === 'info' && <Info className="size-4 md:size-5 lg:size-6 text-blue-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-sm md:text-base text-gray-900 break-words leading-relaxed">{alerta.titulo}</h3>
                        <p className="text-gray-600 text-xs md:text-sm mt-1 break-words leading-relaxed">{alerta.mensaje}</p>
                        <p className="text-xs text-gray-500 mt-2 leading-tight">{alerta.timestamp}</p>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                        <X className="size-4 md:size-5" />
                      </button>
                    </div>
                  </div>
                  {!alerta.leida && <div className="size-2 bg-blue-600 rounded-full mt-2"></div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navegación */}
        {onNavigate && (
          <div className="mt-4 md:mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-2 md:mb-3 lg:mb-4">Configuración de Alertas</h3>
            <div className="flex flex-col md:flex-row gap-2 md:gap-3">
              {[
                { id: 11, name: 'Configuración de Umbrales Críticos', short: 'Umbrales' },
                { id: 13, name: 'Panel de Alertas Inteligentes (ML)', short: 'Alertas ML' },
                { id: 14, name: 'Recomendaciones Accionables', short: 'Recomendaciones' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="flex items-center justify-between px-3 py-2 md:px-4 md:py-2.5 bg-white hover:bg-blue-50 border border-blue-200 hover:border-blue-500 rounded-lg transition-all font-medium text-sm md:text-base text-gray-700 hover:text-blue-700"
                >
                  <span className="hidden md:inline">{item.name}</span>
                  <span className="md:hidden">{item.short}</span>
                  <ArrowRight className="size-4 md:size-5" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
