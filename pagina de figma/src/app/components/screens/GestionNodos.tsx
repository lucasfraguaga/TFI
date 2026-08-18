import { useState } from 'react';
import { Cpu, Battery, Wifi, MapPin, Power, Settings, Plus, ArrowLeft, ChevronDown } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface GestionNodosProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function GestionNodos({ onNavigate, onGoBack, canGoBack }: GestionNodosProps) {
  const [expandedNodo, setExpandedNodo] = useState<string | null>(null);
  const nodos = [
    { id: 'WM-001', nombre: 'Nodo Zona A1', bateria: 95, señal: 85, estado: 'Activo', ubicacion: 'Lote A - Sector 1', temp: 24, humedad: 65 },
    { id: 'WM-002', nombre: 'Nodo Zona A2', bateria: 78, señal: 92, estado: 'Activo', ubicacion: 'Lote A - Sector 2', temp: 25, humedad: 62 },
    { id: 'WM-003', nombre: 'Nodo Zona B1', bateria: 88, señal: 78, estado: 'Activo', ubicacion: 'Lote B - Sector 1', temp: 23, humedad: 68 },
    { id: 'WM-004', nombre: 'Nodo Zona B2', bateria: 45, señal: 88, estado: 'Advertencia', ubicacion: 'Lote B - Sector 2', temp: 26, humedad: 58 },
    { id: 'WM-005', nombre: 'Nodo Zona C1', bateria: 92, señal: 45, estado: 'Advertencia', ubicacion: 'Lote C - Sector 1', temp: 24, humedad: 64 },
    { id: 'WM-006', nombre: 'Nodo Zona C2', bateria: 15, señal: 55, estado: 'Crítico', ubicacion: 'Lote C - Sector 2', temp: 22, humedad: 70 },
    { id: 'WM-007', nombre: 'Nodo Zona D1', bateria: 82, señal: 95, estado: 'Activo', ubicacion: 'Lote D - Sector 1', temp: 25, humedad: 61 },
    { id: 'WM-008', nombre: 'Nodo Zona D2', bateria: 0, señal: 0, estado: 'Inactivo', ubicacion: 'Lote D - Sector 2', temp: null, humedad: null },
  ];

  const getEstadoColor = (estado: string) => {
    switch(estado) {
      case 'Activo': return 'bg-green-100 text-green-800 border-green-300';
      case 'Advertencia': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Crítico': return 'bg-red-100 text-red-800 border-red-300';
      case 'Inactivo': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Gestión de Nodos"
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
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Gestión y Estado de Nodos</h1>
            <p className="text-sm md:text-base text-gray-600 mt-1 leading-relaxed break-words">Listado de hardware Wemos, nivel de batería y calidad de señal</p>
          </div>
          <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
            <Plus className="size-4 md:size-5" />
            Agregar Nodo
          </button>
        </div>

        {/* Resumen */}
        <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8">
          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 flex items-center gap-3 min-h-[68px]">
            <div className="p-2 md:p-2 bg-green-100 rounded-lg flex-shrink-0">
              <Cpu className="size-5 md:size-5 lg:size-6 text-green-600" />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 leading-tight">8</p>
              <p className="text-xs md:text-sm text-gray-600 leading-tight">Total Nodos</p>
            </div>
          </div>

          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 flex items-center gap-3 min-h-[68px]">
            <div className="p-2 md:p-2 bg-green-100 rounded-lg flex-shrink-0">
              <Power className="size-5 md:size-5 lg:size-6 text-green-600" />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-lg md:text-xl lg:text-2xl font-bold text-green-900 leading-tight">5</p>
              <p className="text-xs md:text-sm text-gray-600 leading-tight">Activos</p>
            </div>
          </div>

          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 flex items-center gap-3 min-h-[68px]">
            <div className="p-2 md:p-2 bg-yellow-100 rounded-lg flex-shrink-0">
              <Battery className="size-5 md:size-5 lg:size-6 text-yellow-600" />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-lg md:text-xl lg:text-2xl font-bold text-yellow-900 leading-tight">2</p>
              <p className="text-xs md:text-sm text-gray-600 leading-tight">Advertencias</p>
            </div>
          </div>

          <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6 flex items-center gap-3 min-h-[68px]">
            <div className="p-2 md:p-2 bg-red-100 rounded-lg flex-shrink-0">
              <Wifi className="size-5 md:size-5 lg:size-6 text-red-600" />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-lg md:text-xl lg:text-2xl font-bold text-red-900 leading-tight">1</p>
              <p className="text-xs md:text-sm text-gray-600 leading-tight">Críticos</p>
            </div>
          </div>
        </div>

        {/* Accordion móvil - Cards verticales expandibles */}
        <div className="md:hidden space-y-3">
          {nodos.map((nodo) => {
            const isExpanded = expandedNodo === nodo.id;
            return (
              <div key={nodo.id} className="bg-white rounded-lg shadow p-4">
                {/* Header del card */}
                <button
                  onClick={() => setExpandedNodo(isExpanded ? null : nodo.id)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-gray-900 leading-relaxed">{nodo.nombre}</h3>
                    <p className="text-sm text-gray-600">{nodo.id}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(nodo.estado)}`}>
                      {nodo.estado}
                    </span>
                    <ChevronDown className={`size-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {/* Detalles expandibles */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Ubicación:</span>
                      <span className="font-medium text-gray-900 flex items-center gap-1">
                        <MapPin className="size-4 text-gray-400" />
                        {nodo.ubicacion}
                      </span>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Batería:</span>
                        <span className="font-medium text-gray-900 flex items-center gap-2">
                          <Battery className={`size-4 ${nodo.bateria > 50 ? 'text-green-600' : nodo.bateria > 20 ? 'text-yellow-600' : 'text-red-600'}`} />
                          {nodo.bateria}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${nodo.bateria > 50 ? 'bg-green-600' : nodo.bateria > 20 ? 'bg-yellow-600' : 'bg-red-600'}`}
                          style={{ width: `${nodo.bateria}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Señal:</span>
                        <span className="font-medium text-gray-900 flex items-center gap-2">
                          <Wifi className={`size-4 ${nodo.señal > 70 ? 'text-green-600' : nodo.señal > 40 ? 'text-yellow-600' : 'text-red-600'}`} />
                          {nodo.señal}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${nodo.señal > 70 ? 'bg-green-600' : nodo.señal > 40 ? 'bg-yellow-600' : 'bg-red-600'}`}
                          style={{ width: `${nodo.señal}%` }}
                        ></div>
                      </div>
                    </div>

                    {nodo.temp !== null ? (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Lecturas:</span>
                        <span className="font-medium text-gray-900">
                          {nodo.temp}°C / {nodo.humedad}% HR
                        </span>
                      </div>
                    ) : (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Lecturas:</span>
                        <span className="text-gray-400">Sin datos</span>
                      </div>
                    )}

                    <button className="w-full mt-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                      <Settings className="size-5" />
                      Configurar
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tabla desktop (sin cambios, oculta en móvil) */}
        <div className="hidden md:block bg-white rounded-lg md:rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">ID / Nombre</th>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Ubicación</th>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Batería</th>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Señal</th>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Lecturas</th>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Estado</th>
                  <th className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 text-left text-xs md:text-sm font-semibold text-gray-900">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {nodos.map((nodo) => (
                  <tr key={nodo.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      <div>
                        <p className="text-sm md:text-base font-medium text-gray-900">{nodo.nombre}</p>
                        <p className="text-xs md:text-sm text-gray-600">{nodo.id}</p>
                      </div>
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      <div className="flex items-center gap-1 md:gap-2">
                        <MapPin className="size-3 md:size-4 text-gray-400" />
                        <span className="text-xs md:text-sm text-gray-900">{nodo.ubicacion}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      <div>
                        <div className="flex items-center gap-1 md:gap-2 mb-1">
                          <Battery className={`size-3 md:size-4 ${nodo.bateria > 50 ? 'text-green-600' : nodo.bateria > 20 ? 'text-yellow-600' : 'text-red-600'}`} />
                          <span className="text-xs md:text-sm font-medium text-gray-900">{nodo.bateria}%</span>
                        </div>
                        <div className="w-16 md:w-20 lg:w-24 h-1.5 md:h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${nodo.bateria > 50 ? 'bg-green-600' : nodo.bateria > 20 ? 'bg-yellow-600' : 'bg-red-600'}`}
                            style={{ width: `${nodo.bateria}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      <div>
                        <div className="flex items-center gap-1 md:gap-2 mb-1">
                          <Wifi className={`size-3 md:size-4 ${nodo.señal > 70 ? 'text-green-600' : nodo.señal > 40 ? 'text-yellow-600' : 'text-red-600'}`} />
                          <span className="text-xs md:text-sm font-medium text-gray-900">{nodo.señal}%</span>
                        </div>
                        <div className="w-16 md:w-20 lg:w-24 h-1.5 md:h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${nodo.señal > 70 ? 'bg-green-600' : nodo.señal > 40 ? 'bg-yellow-600' : 'bg-red-600'}`}
                            style={{ width: `${nodo.señal}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      {nodo.temp !== null ? (
                        <div className="text-xs md:text-sm">
                          <p className="text-gray-900">{nodo.temp}°C</p>
                          <p className="text-gray-600">{nodo.humedad}% HR</p>
                        </div>
                      ) : (
                        <span className="text-xs md:text-sm text-gray-400">Sin datos</span>
                      )}
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      <span className={`px-2 py-1 md:px-3 rounded-full text-xs font-medium border ${getEstadoColor(nodo.estado)}`}>
                        {nodo.estado}
                      </span>
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4">
                      <button className="p-1.5 md:p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <Settings className="size-4 md:size-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
