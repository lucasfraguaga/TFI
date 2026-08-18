import { Package, QrCode, Calendar, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface GestionLotesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function GestionLotes({ onNavigate, onGoBack, canGoBack }: GestionLotesProps) {
  const lotes = [
    { id: 'LOTE-2026-A-001', genetica: 'Purple Haze', siembra: '10 Mar 2026', cosecha: '15 Jun 2026', estado: 'En floración', plantas: 50, qr: true },
    { id: 'LOTE-2026-B-002', genetica: 'OG Kush', siembra: '15 Mar 2026', cosecha: '20 Jun 2026', estado: 'Vegetativo', plantas: 45, qr: true },
    { id: 'LOTE-2026-C-003', genetica: 'White Widow', siembra: '20 Mar 2026', cosecha: '25 Jun 2026', estado: 'En floración', plantas: 48, qr: true },
    { id: 'LOTE-2026-D-004', genetica: 'Northern Lights', siembra: '25 Mar 2026', cosecha: '30 Jun 2026', estado: 'En floración', plantas: 52, qr: true },
    { id: 'LOTE-2026-E-005', genetica: 'Sour Diesel', siembra: '01 Abr 2026', cosecha: '05 Jul 2026', estado: 'Vegetativo', plantas: 40, qr: true },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(22)}
        showBackButton={true}
        title="Gestión de Lotes"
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

        <div className="mb-4 md:mb-6 lg:mb-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Gestión de Lotes y Trazabilidad</h1>
          <p className="text-sm md:text-base text-gray-600 mt-1 leading-relaxed break-words">Seguimiento del identificador único de cada tanda de producción</p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:gap-4 lg:gap-6">
          {lotes.map((lote) => (
            <div key={lote.id} className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg hover:shadow-xl transition-shadow">
              <div className="p-3 md:p-4 lg:p-6">
                <div className="flex items-start justify-between mb-3 md:mb-4">
                  <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
                    <div className="p-2 md:p-2.5 lg:p-3 bg-green-100 rounded-lg">
                      <Package className="size-5 md:size-6 lg:size-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900">{lote.id}</h3>
                      <p className="text-sm md:text-base text-gray-600">{lote.genetica}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <span className={`px-2 py-1 md:px-3 md:py-1.5 lg:px-4 lg:py-2 rounded-full text-xs md:text-sm font-medium ${
                      lote.estado === 'En floración' ? 'bg-purple-100 text-purple-800' :
                      lote.estado === 'Vegetativo' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {lote.estado}
                    </span>
                    {lote.qr && (
                      <button className="p-1.5 md:p-2 bg-gray-100 rounded-lg hover:bg-gray-200">
                        <QrCode className="size-4 md:size-5 lg:size-6 text-gray-700" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6 mb-3 md:mb-4">
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <p className="text-xs md:text-sm text-gray-600 mb-1">Fecha de Siembra</p>
                    <div className="flex items-center gap-1 md:gap-2">
                      <Calendar className="size-3 md:size-4 text-gray-400" />
                      <p className="text-sm md:text-base font-medium text-gray-900">{lote.siembra}</p>
                    </div>
                  </div>
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <p className="text-xs md:text-sm text-gray-600 mb-1">Cosecha Estimada</p>
                    <div className="flex items-center gap-1 md:gap-2">
                      <Calendar className="size-3 md:size-4 text-gray-400" />
                      <p className="text-sm md:text-base font-medium text-gray-900">{lote.cosecha}</p>
                    </div>
                  </div>
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <p className="text-xs md:text-sm text-gray-600 mb-1">Cantidad de Plantas</p>
                    <p className="text-sm md:text-base font-medium text-gray-900">{lote.plantas} plantas</p>
                  </div>
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <p className="text-xs md:text-sm text-gray-600 mb-1">Trazabilidad</p>
                    <p className="text-sm md:text-base font-medium text-green-600">✓ Completa</p>
                  </div>
                </div>

                <div className="pt-3 md:pt-4 border-t border-gray-200 flex flex-col md:flex-row gap-2 md:gap-3">
                  <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm md:text-base justify-center">
                    Ver Historial Completo
                  </button>
                  <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm md:text-base justify-center">
                    Generar Reporte
                  </button>
                  <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm md:text-base justify-center">
                    Descargar QR
                  </button>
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
