import { Lightbulb, CheckCircle, X, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface RecomendacionesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function Recomendaciones({ onNavigate, onGoBack, canGoBack }: RecomendacionesProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(12)}
        showBackButton={true}
        title="Recomendaciones"
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(12)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 md:mb-2">Recomendaciones Accionables</h1>
        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8">Sugerencias técnicas basadas en la inteligencia de datos</p>

        <div className="space-y-3 md:space-y-4 lg:space-y-6">
          {[
            { prioridad: 'Alta', accion: 'Incrementar Riego', razon: 'Análisis predictivo detecta estrés hídrico en 24h', lote: 'Lote B', metricas: 'Humedad suelo: 42% → Objetivo: 55%' },
            { prioridad: 'Alta', accion: 'Reducir Temperatura', razon: 'Temperatura sostenida por encima del umbral óptimo', lote: 'Lote D', metricas: 'Temp actual: 27°C → Objetivo: 24°C' },
            { prioridad: 'Media', accion: 'Ajustar pH del Sustrato', razon: 'pH ligeramente bajo para la fase de floración', lote: 'Lote C', metricas: 'pH actual: 5.8 → Objetivo: 6.2' },
            { prioridad: 'Media', accion: 'Aumentar Ventilación', razon: 'Humedad relativa alta favorece aparición de hongos', lote: 'Lote A', metricas: 'HR: 78% → Objetivo: 65%' },
            { prioridad: 'Baja', accion: 'Calibrar Sensor WM-005', razon: 'Desviación en lecturas comparado con sensores cercanos', lote: 'Lote E', metricas: 'Desviación: ±2.3°C' },
          ].map((rec, idx) => (
            <div key={idx} className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
              <div className="flex items-start gap-2 md:gap-3 lg:gap-4">
                <div className={`p-2 md:p-2.5 lg:p-3 rounded-lg ${rec.prioridad === 'Alta' ? 'bg-red-100' : rec.prioridad === 'Media' ? 'bg-yellow-100' : 'bg-blue-100'}`}>
                  <Lightbulb className={`size-5 md:size-6 lg:size-8 ${rec.prioridad === 'Alta' ? 'text-red-600' : rec.prioridad === 'Media' ? 'text-yellow-600' : 'text-blue-600'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2 md:mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                        <span className={`px-2 py-1 md:px-3 rounded-full text-xs font-semibold ${
                          rec.prioridad === 'Alta' ? 'bg-red-100 text-red-800' :
                          rec.prioridad === 'Media' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          Prioridad {rec.prioridad}
                        </span>
                        <span className="text-xs md:text-sm text-gray-600">{rec.lote}</span>
                      </div>
                      <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900">{rec.accion}</h3>
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-gray-700 mb-2 md:mb-3">{rec.razon}</p>
                  <div className="p-2 md:p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs md:text-sm font-mono text-gray-800">{rec.metricas}</p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-3 mt-3 md:mt-4">
                    <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 text-sm md:text-base">
                      <CheckCircle className="size-4 md:size-5" />
                      Aplicar Recomendación
                    </button>
                    <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 flex items-center justify-center gap-2 text-sm md:text-base">
                      <X className="size-4 md:size-5" />
                      Descartar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
