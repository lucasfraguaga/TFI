import { useState } from 'react';
import { BookOpen, Plus, Edit, ArrowLeft, ChevronDown } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface LibroCampoProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function LibroCampo({ onNavigate, onGoBack, canGoBack }: LibroCampoProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const intervenciones = [
    { id: 1, fecha: '25 Abr 2026', tipo: 'Poda', lote: 'Lote A', descripcion: 'Poda apical en sector 1', responsable: 'Juan Pérez' },
    { id: 2, fecha: '24 Abr 2026', tipo: 'Fertilización', lote: 'Lote B', descripcion: 'Aplicación NPK 10-10-10', responsable: 'María García' },
    { id: 3, fecha: '23 Abr 2026', tipo: 'Riego', lote: 'Todos', descripcion: 'Riego programado 500ml/planta', responsable: 'Sistema Automático' },
    { id: 4, fecha: '22 Abr 2026', tipo: 'Siembra', lote: 'Lote E', descripcion: 'Siembra de 50 esquejes Northern Lights', responsable: 'Juan Pérez' },
    { id: 5, fecha: '21 Abr 2026', tipo: 'Control de Plagas', lote: 'Lote C', descripcion: 'Inspección y aplicación preventiva', responsable: 'Carlos Ruiz' },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(22)}
        showBackButton={true}
        title="Libro de Campo"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(22)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6 lg:mb-8">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Libro de Campo Digital</h1>
            <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1 leading-relaxed break-words">Registro de intervenciones manuales (poda, fertilización, siembra)</p>
          </div>
          <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 text-sm md:text-base">
            <Plus className="size-4 md:size-5" />
            Nueva Intervención
          </button>
        </div>

        {/* Accordion móvil */}
        <div className="md:hidden space-y-3 mb-4">
          {intervenciones.map((intervencion) => (
            <div key={intervencion.id} className="bg-white rounded-lg shadow">
              <button
                onClick={() => setExpandedId(expandedId === intervencion.id ? null : intervencion.id)}
                className="w-full flex items-center justify-between p-4 min-h-[48px]"
              >
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      intervencion.tipo === 'Poda' ? 'bg-purple-100 text-purple-800' :
                      intervencion.tipo === 'Fertilización' ? 'bg-green-100 text-green-800' :
                      intervencion.tipo === 'Riego' ? 'bg-blue-100 text-blue-800' :
                      intervencion.tipo === 'Siembra' ? 'bg-orange-100 text-orange-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {intervencion.tipo}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-gray-900">{intervencion.lote}</p>
                  <p className="text-xs text-gray-600">{intervencion.fecha}</p>
                </div>
                <ChevronDown className={`size-5 text-gray-400 transition-transform ${expandedId === intervencion.id ? 'rotate-180' : ''}`} />
              </button>
              {expandedId === intervencion.id && (
                <div className="px-4 pb-4 pt-2 border-t border-gray-200 space-y-2 leading-relaxed">
                  <div>
                    <p className="text-xs text-gray-600">Descripción</p>
                    <p className="text-sm text-gray-900">{intervencion.descripcion}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Responsable</p>
                    <p className="text-sm text-gray-900">{intervencion.responsable}</p>
                  </div>
                  <button className="w-full mt-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 min-h-[48px]">
                    <Edit className="size-4" />
                    Editar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tabla desktop */}
        <div className="hidden md:block bg-white rounded-lg md:rounded-xl shadow md:shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-sm font-semibold text-gray-900">Fecha</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-sm font-semibold text-gray-900">Tipo</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-sm font-semibold text-gray-900">Lote</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-sm font-semibold text-gray-900">Descripción</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-sm font-semibold text-gray-900">Responsable</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 text-left text-sm font-semibold text-gray-900">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {intervenciones.map((intervencion) => (
                <tr key={intervencion.id} className="hover:bg-gray-50">
                  <td className="px-4 lg:px-6 py-3 lg:py-4 text-sm text-gray-900">{intervencion.fecha}</td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      intervencion.tipo === 'Poda' ? 'bg-purple-100 text-purple-800' :
                      intervencion.tipo === 'Fertilización' ? 'bg-green-100 text-green-800' :
                      intervencion.tipo === 'Riego' ? 'bg-blue-100 text-blue-800' :
                      intervencion.tipo === 'Siembra' ? 'bg-orange-100 text-orange-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {intervencion.tipo}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4 font-medium text-sm text-gray-900">{intervencion.lote}</td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4 text-sm text-gray-700">{intervencion.descripcion}</td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4 text-sm text-gray-900">{intervencion.responsable}</td>
                  <td className="px-4 lg:px-6 py-3 lg:py-4">
                    <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg">
                      <Edit className="size-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

        <div className="mt-4 md:mt-6 bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl p-3 md:p-4 flex items-start gap-2 md:gap-3">
          <BookOpen className="size-4 md:size-5 lg:size-6 text-blue-600 mt-0.5" />
          <div>
            <p className="font-semibold text-sm md:text-base text-blue-900">Trazabilidad Completa</p>
            <p className="text-xs md:text-sm text-blue-700 mt-1">
              Todos los registros del Libro de Campo Digital se integran automáticamente en los reportes de auditoría GlobalGAP.
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
