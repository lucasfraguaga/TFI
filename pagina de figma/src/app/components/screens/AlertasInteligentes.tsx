import { Brain, TrendingUp, AlertTriangle, CheckCircle, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface AlertasInteligentesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function AlertasInteligentes({ onNavigate, onGoBack, canGoBack }: AlertasInteligentesProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(12)}
        showBackButton={true}
        title="Alertas Inteligentes"
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(12)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 md:mb-2">Panel de Alertas Inteligentes (ML)</h1>
        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8">Visualización de detecciones predictivas realizadas por el modelo</p>

        <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8">
          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 flex items-center justify-center min-h-[72px]">
            <div className="flex items-center gap-2 md:gap-3">
              <Brain className="size-5 md:size-6 lg:size-8 text-purple-600 flex-shrink-0" />
              <div className="flex flex-col items-start">
                <p className="text-lg md:text-2xl lg:text-3xl font-bold text-purple-900 leading-tight">87%</p>
                <p className="text-xs md:text-sm text-purple-700 leading-tight">Precisión ML</p>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 flex items-center justify-center min-h-[72px]">
            <div className="flex items-center gap-2 md:gap-3">
              <CheckCircle className="size-5 md:size-6 lg:size-8 text-green-600 flex-shrink-0" />
              <div className="flex flex-col items-start">
                <p className="text-lg md:text-2xl lg:text-3xl font-bold text-green-900 leading-tight">124</p>
                <p className="text-xs md:text-sm text-green-700 leading-tight">Pred. Correctas</p>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 flex items-center justify-center min-h-[72px]">
            <div className="flex items-center gap-2 md:gap-3">
              <AlertTriangle className="size-5 md:size-6 lg:size-8 text-yellow-600 flex-shrink-0" />
              <div className="flex flex-col items-start">
                <p className="text-lg md:text-2xl lg:text-3xl font-bold text-yellow-900 leading-tight">3</p>
                <p className="text-xs md:text-sm text-yellow-700 leading-tight">Alertas Activas</p>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 flex items-center justify-center min-h-[72px]">
            <div className="flex items-center gap-2 md:gap-3">
              <TrendingUp className="size-5 md:size-6 lg:size-8 text-blue-600 flex-shrink-0" />
              <div className="flex flex-col items-start">
                <p className="text-lg md:text-2xl lg:text-3xl font-bold text-blue-900 leading-tight">+12%</p>
                <p className="text-xs md:text-sm text-blue-700 leading-tight">Mejora vs Manual</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 md:space-y-4 lg:space-y-6">
          {[
            { riesgo: 'Alto', tipo: 'Estrés Hídrico', lote: 'Lote B', probabilidad: 85, tiempo: '24-48h', confianza: 92 },
            { riesgo: 'Medio', tipo: 'Riesgo de Hongos', lote: 'Lote C', probabilidad: 62, tiempo: '48-72h', confianza: 78 },
            { riesgo: 'Bajo', tipo: 'Deficiencia Nutricional', lote: 'Lote A', probabilidad: 35, tiempo: '72h+', confianza: 65 },
          ].map((prediccion, idx) => (
            <div key={idx} className={`bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 border-l-4 ${
              prediccion.riesgo === 'Alto' ? 'border-red-500' :
              prediccion.riesgo === 'Medio' ? 'border-yellow-500' : 'border-blue-500'
            }`}>
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                    <span className={`px-2 py-1 md:px-3 rounded-full text-xs font-semibold ${
                      prediccion.riesgo === 'Alto' ? 'bg-red-100 text-red-800' :
                      prediccion.riesgo === 'Medio' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      Riesgo {prediccion.riesgo}
                    </span>
                    <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900">{prediccion.tipo}</h3>
                  </div>
                  <p className="text-xs md:text-sm lg:text-base text-gray-600 break-words leading-relaxed">
                    {prediccion.lote} · Ventana temporal: {prediccion.tiempo}
                  </p>
                </div>
                <Brain className={`size-5 md:size-6 lg:size-8 ${
                  prediccion.riesgo === 'Alto' ? 'text-red-600' :
                  prediccion.riesgo === 'Medio' ? 'text-yellow-600' : 'text-blue-600'
                }`} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-6">
                <div>
                  <p className="text-xs md:text-sm text-gray-600 mb-2">Probabilidad de Ocurrencia</p>
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="flex-1 h-3 md:h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full ${prediccion.riesgo === 'Alto' ? 'bg-red-600' : prediccion.riesgo === 'Medio' ? 'bg-yellow-500' : 'bg-blue-500'}`} style={{ width: `${prediccion.probabilidad}%` }}></div>
                    </div>
                    <span className="text-sm md:text-base font-bold text-gray-900">{prediccion.probabilidad}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-600 mb-2">Confianza del Modelo</p>
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="flex-1 h-3 md:h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-600" style={{ width: `${prediccion.confianza}%` }}></div>
                    </div>
                    <span className="text-sm md:text-base font-bold text-gray-900">{prediccion.confianza}%</span>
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
