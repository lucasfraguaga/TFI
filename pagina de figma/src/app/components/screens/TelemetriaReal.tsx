import { Activity, Thermometer, Droplets, Sun, Wind, Circle, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface TelemetriaRealProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function TelemetriaReal({ onNavigate, onGoBack, canGoBack }: TelemetriaRealProps) {
  const datos = [
    { timestamp: '14:35:42', nodo: 'WM-001', temp: 24.2, humedad: 65.3, luz: 850, suelo: 45 },
    { timestamp: '14:35:39', nodo: 'WM-003', temp: 23.8, humedad: 67.1, luz: 820, suelo: 48 },
    { timestamp: '14:35:37', nodo: 'WM-002', temp: 25.1, humedad: 62.4, luz: 880, suelo: 42 },
    { timestamp: '14:35:34', nodo: 'WM-007', temp: 24.9, humedad: 61.8, luz: 895, suelo: 41 },
    { timestamp: '14:35:31', nodo: 'WM-005', temp: 23.5, humedad: 68.2, luz: 810, suelo: 49 },
    { timestamp: '14:35:28', nodo: 'WM-004', temp: 26.3, humedad: 58.1, luz: 920, suelo: 38 },
    { timestamp: '14:35:25', nodo: 'WM-001', temp: 24.3, humedad: 65.1, luz: 855, suelo: 45 },
    { timestamp: '14:35:22', nodo: 'WM-003', temp: 23.9, humedad: 66.9, luz: 825, suelo: 47 },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-900">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Telemetría Real"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-400 hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6 lg:mb-8">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">Telemetría en Tiempo Real</h1>
            <p className="text-gray-400 mt-1 text-sm md:text-base">Visualización del flujo de datos crudos (Live Stream)</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:gap-3 lg:gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-green-900/50 border border-green-700 rounded-lg">
              <Circle className="size-2 md:size-3 text-green-400 fill-green-400 animate-pulse" />
              <span className="text-xs md:text-sm text-green-400 font-medium">LIVE</span>
            </div>
            <div className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-800 border border-gray-700 rounded-lg">
              <span className="text-xs md:text-sm text-gray-400">Buffer: </span>
              <span className="text-xs md:text-sm text-white font-mono">1,247 msg/s</span>
            </div>
          </div>
        </div>

        {/* Panel de Métricas en Vivo - Stack vertical completo en móvil */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8">
          <div className="flex-1 bg-gradient-to-br from-orange-900/30 to-orange-800/20 border border-orange-700/50 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 min-h-[88px] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <Thermometer className="size-6 md:size-8 lg:size-10 text-orange-400" />
              <div className="text-right flex flex-col items-end">
                <p className="text-xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">24.5°C</p>
                <p className="text-[10px] md:text-xs text-orange-400 mt-1">AVG</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-gray-400">Temperatura</span>
              <span className="text-xs md:text-sm text-orange-400">+0.3°</span>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-blue-900/30 to-blue-800/20 border border-blue-700/50 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 min-h-[88px] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <Droplets className="size-6 md:size-8 lg:size-10 text-blue-400" />
              <div className="text-right flex flex-col items-end">
                <p className="text-xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">64.2%</p>
                <p className="text-[10px] md:text-xs text-blue-400 mt-1">AVG</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-gray-400">Humedad</span>
              <span className="text-xs md:text-sm text-blue-400">-1.2%</span>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-yellow-900/30 to-yellow-800/20 border border-yellow-700/50 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 min-h-[88px] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <Sun className="size-6 md:size-8 lg:size-10 text-yellow-400" />
              <div className="text-right flex flex-col items-end">
                <p className="text-xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">857</p>
                <p className="text-[10px] md:text-xs text-yellow-400 mt-1">LUX</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-gray-400">Luminosidad</span>
              <span className="text-xs md:text-sm text-yellow-400">+42</span>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-green-900/30 to-green-800/20 border border-green-700/50 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 min-h-[88px] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <Wind className="size-6 md:size-8 lg:size-10 text-green-400" />
              <div className="text-right flex flex-col items-end">
                <p className="text-xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">44.3%</p>
                <p className="text-[10px] md:text-xs text-green-400 mt-1">AVG</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-gray-400">Hum. Suelo</span>
              <span className="text-xs md:text-sm text-green-400">+2.1%</span>
            </div>
          </div>
        </div>

        {/* Stream de Datos */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg md:rounded-xl overflow-hidden">
          <div className="bg-gray-900 border-b border-gray-700 px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
            <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-2 md:gap-0">
              <h2 className="text-base md:text-lg lg:text-xl font-bold text-white flex items-center gap-2">
                <Activity className="size-4 md:size-5 lg:size-6 text-green-400" />
                Data Stream (MQTT)
              </h2>
              <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
                <button className="px-2 py-1 md:px-3 md:py-1.5 bg-gray-700 text-gray-300 rounded text-xs md:text-sm hover:bg-gray-600">
                  Pausar
                </button>
                <button className="px-2 py-1 md:px-3 md:py-1.5 bg-gray-700 text-gray-300 rounded text-xs md:text-sm hover:bg-gray-600">
                  Limpiar
                </button>
                <button className="px-2 py-1 md:px-3 md:py-1.5 bg-green-600 text-white rounded text-xs md:text-sm hover:bg-green-700">
                  Exportar
                </button>
              </div>
            </div>
          </div>

          <div className="p-3 md:p-4">
            <div className="font-mono text-xs md:text-sm space-y-1 md:space-y-2 max-h-80 md:max-h-96 overflow-y-auto">
              {datos.map((dato, idx) => (
                <div key={idx} className="flex items-start gap-2 md:gap-4 py-1.5 md:py-2 hover:bg-gray-700/30 rounded px-2 md:px-3 transition-colors">
                  <span className="text-gray-500 text-[10px] md:text-xs mt-0.5">{dato.timestamp}</span>
                  <span className={`px-1.5 py-0.5 md:px-2 rounded text-[10px] md:text-xs font-semibold ${
                    dato.nodo.includes('001') ? 'bg-blue-900/50 text-blue-300' :
                    dato.nodo.includes('002') ? 'bg-purple-900/50 text-purple-300' :
                    dato.nodo.includes('003') ? 'bg-green-900/50 text-green-300' :
                    dato.nodo.includes('004') ? 'bg-yellow-900/50 text-yellow-300' :
                    dato.nodo.includes('005') ? 'bg-pink-900/50 text-pink-300' :
                    'bg-orange-900/50 text-orange-300'
                  }`}>
                    {dato.nodo}
                  </span>
                  <div className="flex-1 text-gray-300 text-[10px] md:text-xs lg:text-sm">
                    <span className="text-orange-400">temp:</span>{dato.temp.toFixed(1)}°C,{' '}
                    <span className="text-blue-400">hum:</span>{dato.humedad.toFixed(1)}%,{' '}
                    <span className="text-yellow-400">luz:</span>{dato.luz}lux,{' '}
                    <span className="text-green-400">suelo:</span>{dato.suelo}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gráfico en Tiempo Real - Con scroll horizontal en móvil */}
        <div className="mt-4 md:mt-6 bg-gray-800 border border-gray-700 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
          <h3 className="text-base md:text-lg font-semibold text-white mb-3 md:mb-4">Gráfico en Vivo - Temperatura</h3>
          <div className="overflow-x-auto md:overflow-visible">
            <div className="min-w-[600px] md:min-w-0">
          <div className="h-48 md:h-56 lg:h-64 bg-gray-900 rounded-lg flex items-end justify-around p-2 md:p-3 lg:p-4 gap-0.5 md:gap-1">
            {Array.from({ length: 60 }).map((_, i) => {
              const height = 30 + Math.random() * 60;
              return (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-orange-600 to-orange-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  style={{ height: `${height}%` }}
                ></div>
              );
            })}
          </div>
          <div className="flex justify-between mt-3 md:mt-4 text-xs md:text-sm text-gray-500">
            <span>-60s</span>
            <span>-30s</span>
            <span>Ahora</span>
          </div>
          </div>
          </div>
        </div>

        {/* Estadísticas del Broker MQTT */}
        <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 lg:gap-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Mensajes Recibidos</p>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white">2,847,392</p>
            <p className="text-xs text-green-400 mt-1 md:mt-2">+1,247/s</p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Nodos Conectados</p>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white">7 / 8</p>
            <p className="text-xs text-yellow-400 mt-1 md:mt-2">1 desconectado</p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6">
            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Latencia Promedio</p>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white">42 ms</p>
            <p className="text-xs text-green-400 mt-1 md:mt-2">Excelente</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
