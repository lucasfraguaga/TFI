import { Droplets, Zap, FlaskConical, AlertCircle, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface SaludSustratoProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function SaludSustrato({ onNavigate, onGoBack, canGoBack }: SaludSustratoProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Salud del Sustrato"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="mb-4 md:mb-6 lg:mb-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Tablero de Salud del Sustrato</h1>
          <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1 leading-relaxed break-words">Indicadores específicos de saturación hídrica, conductividad y pH del suelo</p>
        </div>

        {/* Alertas */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg md:rounded-xl p-3 md:p-4 mb-4 md:mb-6 flex items-start gap-2 md:gap-3">
          <AlertCircle className="size-4 md:size-5 lg:size-6 text-yellow-600 mt-0.5" />
          <div>
            <p className="font-semibold text-sm md:text-base text-yellow-900">2 Alertas de Sustrato</p>
            <p className="text-xs md:text-sm text-yellow-700 mt-1">Lote C: pH fuera de rango óptimo | Lote B: Baja saturación hídrica</p>
          </div>
        </div>

        {/* Indicadores Principales */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8">
          <div className="flex-1 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <Droplets className="size-6 md:size-8 lg:size-12 text-blue-600" />
              <div className="text-right">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-900">65%</p>
                <p className="text-xs md:text-sm text-blue-700">Promedio</p>
              </div>
            </div>
            <h3 className="font-semibold text-sm md:text-base text-blue-900 mb-2">Saturación Hídrica</h3>
            <div className="h-2 md:h-3 bg-blue-200 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-blue-600"></div>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <Zap className="size-6 md:size-8 lg:size-12 text-purple-600" />
              <div className="text-right">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-900">1.8</p>
                <p className="text-xs md:text-sm text-purple-700">mS/cm</p>
              </div>
            </div>
            <h3 className="font-semibold text-sm md:text-base text-purple-900 mb-2">Conductividad Eléctrica</h3>
            <div className="h-2 md:h-3 bg-purple-200 rounded-full overflow-hidden">
              <div className="h-full w-3/5 bg-purple-600"></div>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <FlaskConical className="size-6 md:size-8 lg:size-12 text-green-600" />
              <div className="text-right">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-900">6.2</p>
                <p className="text-xs md:text-sm text-green-700">pH</p>
              </div>
            </div>
            <h3 className="font-semibold text-sm md:text-base text-green-900 mb-2">pH del Suelo</h3>
            <div className="h-2 md:h-3 bg-green-200 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-green-600"></div>
            </div>
          </div>
        </div>

        {/* Detalles por Lote */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg">
          <div className="p-3 md:p-4 lg:p-6 border-b border-gray-200">
            <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900">Estado del Sustrato por Lote</h2>
          </div>
          <div className="p-3 md:p-4 lg:p-6">
            <div className="space-y-3 md:space-y-4 lg:space-y-6">
              {[
                { lote: 'Lote A', saturacion: 68, ec: 1.9, ph: 6.3, estado: 'Óptimo', color: 'green' },
                { lote: 'Lote B', saturacion: 52, ec: 1.7, ph: 6.1, estado: 'Advertencia', color: 'yellow' },
                { lote: 'Lote C', saturacion: 65, ec: 1.8, ph: 5.8, estado: 'Advertencia', color: 'yellow' },
                { lote: 'Lote D', saturacion: 70, ec: 2.0, ph: 6.4, estado: 'Óptimo', color: 'green' },
                { lote: 'Lote E', saturacion: 66, ec: 1.8, ph: 6.2, estado: 'Óptimo', color: 'green' },
              ].map((lote) => (
                <div key={lote.lote} className="p-3 md:p-4 lg:p-6 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900">{lote.lote}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs md:text-sm font-medium ${
                      lote.color === 'green' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {lote.estado}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs md:text-sm text-gray-600">Saturación Hídrica</span>
                        <span className="font-semibold text-sm md:text-base text-gray-900">{lote.saturacion}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${lote.saturacion >= 60 ? 'bg-blue-600' : 'bg-yellow-500'}`}
                          style={{ width: `${lote.saturacion}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Óptimo: 60-75%</p>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs md:text-sm text-gray-600">EC (mS/cm)</span>
                        <span className="font-semibold text-sm md:text-base text-gray-900">{lote.ec}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-600"
                          style={{ width: `${(lote.ec / 3) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Óptimo: 1.5-2.5</p>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs md:text-sm text-gray-600">pH</span>
                        <span className="font-semibold text-sm md:text-base text-gray-900">{lote.ph}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${lote.ph >= 6.0 && lote.ph <= 6.5 ? 'bg-green-600' : 'bg-yellow-500'}`}
                          style={{ width: `${((lote.ph - 5) / 3) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Óptimo: 6.0-6.5</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
