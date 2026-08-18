import { BarChart3, TrendingUp, Award, ArrowRight, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface ComparativaLotesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function ComparativaLotes({ onNavigate, onGoBack, canGoBack }: ComparativaLotesProps) {
  const lotes = [
    { nombre: 'Lote A - Purple Haze', temp: 24.2, humedad: 65, rendimiento: 92, calidad: 4.7, color: 'purple' },
    { nombre: 'Lote B - OG Kush', temp: 25.1, humedad: 62, rendimiento: 88, calidad: 4.5, color: 'green' },
    { nombre: 'Lote C - White Widow', temp: 23.8, humedad: 68, rendimiento: 85, calidad: 4.3, color: 'blue' },
    { nombre: 'Lote D - Northern Lights', temp: 24.9, humedad: 61, rendimiento: 95, calidad: 4.9, color: 'indigo' },
    { nombre: 'Lote E - Sour Diesel', temp: 23.5, humedad: 67, rendimiento: 90, calidad: 4.6, color: 'orange' },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Comparativa Lotes"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="mb-4 md:mb-6 lg:mb-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Comparativa de Rendimiento entre Lotes</h1>
          <p className="text-gray-600 mt-1 text-xs md:text-sm lg:text-base leading-relaxed break-words">Benchmarking para comparar el comportamiento de distintas genéticas o sectores</p>
        </div>

        {/* Comparativa Visual */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-8 mb-4 md:mb-6">
          <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4 lg:mb-6">Rendimiento General</h2>
          <div className="space-y-3 md:space-y-4 lg:space-y-6">
            {lotes.map((lote) => (
              <div key={lote.nombre}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm md:text-base text-gray-900">{lote.nombre}</span>
                  <span className="text-lg md:text-xl lg:text-2xl font-bold text-green-600">{lote.rendimiento}%</span>
                </div>
                <div className="h-6 md:h-8 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-${lote.color}-500 to-${lote.color}-400 flex items-center justify-end pr-3 md:pr-4`}
                    style={{ width: `${lote.rendimiento}%` }}
                  >
                    <span className="text-xs font-semibold text-white">{lote.rendimiento}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Métricas Comparativas */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 lg:gap-6 mb-4 md:mb-6">
          <div className="flex-1 bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
              <TrendingUp className="size-4 md:size-5 text-green-600" />
              Mejor Rendimiento
            </h3>
            <div className="text-center py-3 md:py-4">
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-600 mb-2">95%</p>
              <p className="text-xs md:text-sm lg:text-base text-gray-600">Lote D - Northern Lights</p>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
              <Award className="size-4 md:size-5 text-yellow-600" />
              Mejor Calidad
            </h3>
            <div className="text-center py-3 md:py-4">
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-yellow-600 mb-2">4.9</p>
              <p className="text-xs md:text-sm lg:text-base text-gray-600">Lote D - Northern Lights</p>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
              <BarChart3 className="size-4 md:size-5 text-blue-600" />
              Promedio General
            </h3>
            <div className="text-center py-3 md:py-4">
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">90%</p>
              <p className="text-xs md:text-sm lg:text-base text-gray-600">Todos los lotes</p>
            </div>
          </div>
        </div>

        {/* Tabla Comparativa Detallada - Con scroll horizontal en móvil */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] md:min-w-0">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Lote / Genética</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">Temp. Promedio</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">Humedad Promedio</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">Rendimiento</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">Calidad</th>
                <th className="px-4 md:px-6 py-3 md:py-4 text-center text-xs md:text-sm font-semibold text-gray-900">Ranking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {lotes.sort((a, b) => b.rendimiento - a.rendimiento).map((lote, idx) => (
                <tr key={lote.nombre} className="hover:bg-gray-50">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-medium text-gray-900 text-sm md:text-base">{lote.nombre}</td>
                  <td className="px-4 md:px-6 py-3 md:py-4 text-center text-gray-900 text-sm md:text-base">{lote.temp}°C</td>
                  <td className="px-4 md:px-6 py-3 md:py-4 text-center text-gray-900 text-sm md:text-base">{lote.humedad}%</td>
                  <td className="px-4 md:px-6 py-3 md:py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      lote.rendimiento >= 90 ? 'bg-green-100 text-green-800' :
                      lote.rendimiento >= 85 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {lote.rendimiento}%
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={`text-base md:text-lg ${i < Math.floor(lote.calidad) ? 'text-yellow-400' : 'text-gray-300'}`}>
                          ★
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-3 md:py-4 text-center">
                    <span className="text-xl md:text-2xl font-bold text-gray-900">#{idx + 1}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

        {/* Navegación */}
        {onNavigate && (
          <div className="mt-4 md:mt-6 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
            <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-2 md:mb-3">Configuración Avanzada</h3>
            <button
              onClick={() => onNavigate(15)}
              className="w-full flex items-center justify-between px-3 py-2 md:px-4 md:py-3 bg-white hover:bg-purple-50 border border-purple-200 hover:border-purple-500 rounded-lg transition-all font-medium text-sm md:text-base text-gray-700 hover:text-purple-700"
            >
              <span>Parámetros por Genética</span>
              <ArrowRight className="size-4 md:size-5" />
            </button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
