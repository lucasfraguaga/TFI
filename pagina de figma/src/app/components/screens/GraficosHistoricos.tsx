import { LineChart, Calendar, Download, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface GraficosHistoricosProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function GraficosHistoricos({ onNavigate, onGoBack, canGoBack }: GraficosHistoricosProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Gráficos Históricos"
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

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6 lg:mb-8">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Gráficos Históricos Avanzados</h1>
            <p className="text-sm md:text-base text-gray-600 mt-1 leading-relaxed break-words">Análisis de series temporales de variables ambientales</p>
          </div>
          <div className="flex flex-col md:flex-row gap-2 md:gap-3 lg:gap-4">
            <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 text-sm md:text-base bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
              <Calendar className="size-4 md:size-5" />
              Rango de Fechas
            </button>
            <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 text-sm md:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
              <Download className="size-4 md:size-5" />
              Exportar
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 mb-4 md:mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <div>
              <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Periodo</label>
              <select className="w-full px-3 py-3 md:px-4 md:py-2.5 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]">
                <option>Últimas 24 horas</option>
                <option>Última semana</option>
                <option>Último mes</option>
                <option>Personalizado</option>
              </select>
            </div>
            <div>
              <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Lote</label>
              <select className="w-full px-3 py-3 md:px-4 md:py-2.5 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]">
                <option>Todos los lotes</option>
                <option>Lote A</option>
                <option>Lote B</option>
                <option>Lote C</option>
              </select>
            </div>
            <div>
              <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Variable</label>
              <select className="w-full px-3 py-3 md:px-4 md:py-2.5 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]">
                <option>Todas</option>
                <option>Temperatura</option>
                <option>Humedad</option>
                <option>Luz</option>
              </select>
            </div>
            <div>
              <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">Agregación</label>
              <select className="w-full px-3 py-3 md:px-4 md:py-2.5 text-sm md:text-base border border-gray-300 rounded-lg min-h-[44px]">
                <option>Por hora</option>
                <option>Por día</option>
                <option>Sin agrupar</option>
              </select>
            </div>
          </div>
        </div>

        {/* Gráfico Principal - Temperatura con scroll horizontal en móvil */}
        <div className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 mb-4 md:mb-6">
          <h3 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4">Temperatura - Últimas 24h</h3>
          <div className="overflow-x-auto md:overflow-visible">
            <div className="min-w-[600px] md:min-w-0">
          <div className="h-64 md:h-72 lg:h-80 bg-gray-50 rounded-lg flex items-end justify-around p-3 md:p-4 lg:p-6 gap-0.5 md:gap-1">
            {Array.from({ length: 24 }).map((_, i) => {
              const height = 40 + Math.sin(i / 3) * 30 + Math.random() * 10;
              return (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-orange-500 to-orange-300 rounded-t hover:from-orange-600 hover:to-orange-400 transition-colors cursor-pointer"
                    style={{ height: `${height}%` }}
                  ></div>
                  <span className="text-[10px] md:text-xs text-gray-500 mt-1 md:mt-2">{i}h</span>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-2 md:gap-0 mt-3 md:mt-4 text-xs md:text-sm text-gray-600">
            <div>Min: <span className="font-semibold text-blue-600">21.5°C</span></div>
            <div>Promedio: <span className="font-semibold text-gray-900">24.2°C</span></div>
            <div>Max: <span className="font-semibold text-red-600">27.8°C</span></div>
          </div>
          </div>
          </div>
        </div>

        {/* Gráficos Secundarios */}
        <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6">
          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Humedad Relativa</h3>
            <div className="overflow-x-auto md:overflow-visible">
              <div className="min-w-[600px] md:min-w-0">
            <div className="h-48 md:h-56 lg:h-64 bg-gray-50 rounded-lg flex items-end justify-around p-2 md:p-3 lg:p-4">
              {Array.from({ length: 24 }).map((_, i) => {
                const height = 50 + Math.cos(i / 4) * 25 + Math.random() * 10;
                return (
                  <div key={i} className="flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            </div>
            </div>
          </div>

          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Luminosidad (Lux)</h3>
            <div className="overflow-x-auto md:overflow-visible">
              <div className="min-w-[600px] md:min-w-0">
            <div className="h-48 md:h-56 lg:h-64 bg-gray-50 rounded-lg flex items-end justify-around p-2 md:p-3 lg:p-4">
              {Array.from({ length: 24 }).map((_, i) => {
                const height = i < 6 || i > 18 ? 10 : 60 + Math.random() * 30;
                return (
                  <div key={i} className="flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-yellow-500 to-yellow-300 rounded-t"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            </div>
            </div>
          </div>

          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">VPD (Déficit de Presión de Vapor)</h3>
            <div className="overflow-x-auto md:overflow-visible">
              <div className="min-w-[600px] md:min-w-0">
            <div className="h-48 md:h-56 lg:h-64 bg-gray-50 rounded-lg flex items-end justify-around p-2 md:p-3 lg:p-4">
              {Array.from({ length: 24 }).map((_, i) => {
                const height = 45 + Math.sin(i / 5) * 20 + Math.random() * 15;
                return (
                  <div key={i} className="flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-purple-500 to-purple-300 rounded-t"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            </div>
            </div>
          </div>

          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Humedad del Suelo</h3>
            <div className="overflow-x-auto md:overflow-visible">
              <div className="min-w-[600px] md:min-w-0">
            <div className="h-48 md:h-56 lg:h-64 bg-gray-50 rounded-lg flex items-end justify-around p-2 md:p-3 lg:p-4">
              {Array.from({ length: 24 }).map((_, i) => {
                const height = 55 + (i % 8 === 0 ? 25 : -2 * (i % 8)) + Math.random() * 5;
                return (
                  <div key={i} className="flex-1">
                    <div
                      className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
