import { FileText, Download, Share2, Printer, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface PrevisualizacionGlobalGAPProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function PrevisualizacionGlobalGAP({ onNavigate, onGoBack, canGoBack }: PrevisualizacionGlobalGAPProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(22)}
        showBackButton={true}
        title="Preview GlobalGAP"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(22)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4 justify-between mb-4 md:mb-6 lg:mb-8">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Previsualización de Reporte GlobalGAP</h1>
            <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1 leading-relaxed break-words">Vista previa del documento PDF generado automáticamente</p>
          </div>
          <div className="flex flex-col md:flex-row gap-2 md:gap-3">
            <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 text-sm md:text-base">
              <Printer className="size-4 md:size-5" />
              Imprimir
            </button>
            <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 text-sm md:text-base">
              <Share2 className="size-4 md:size-5" />
              Compartir
            </button>
            <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 text-sm md:text-base">
              <Download className="size-4 md:size-5" />
              Descargar PDF
            </button>
          </div>
        </div>

        {/* Vista Previa del Documento */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg lg:shadow-2xl p-3 md:p-6 lg:p-8 xl:p-12">
          {/* Portada */}
          <div className="border-b-4 border-green-600 pb-4 md:pb-6 lg:pb-8 mb-4 md:mb-6 lg:mb-8">
            <div className="flex flex-col md:flex-row items-start justify-between gap-3 md:gap-4 mb-4 md:mb-6 lg:mb-8">
              <div>
                <h1 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 mb-2">Reporte de Auditoría</h1>
                <h2 className="text-base md:text-lg lg:text-xl xl:text-2xl text-green-600 font-semibold">GlobalGAP - Cannabis Medicinal</h2>
              </div>
              <div className="text-right">
                <div className="size-16 md:size-20 bg-green-600 rounded-lg flex items-center justify-center mb-2">
                  <FileText className="size-8 md:size-10 lg:size-12 text-white" />
                </div>
                <p className="text-xs md:text-sm text-gray-600">SIMAPA v2.3</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-6 lg:gap-8">
              <div className="flex-1">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3">Información del Productor</h3>
                <div className="space-y-2 text-xs md:text-sm">
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Razón Social:</span>
                    <span className="text-gray-900 font-medium">AgroTech Cannabis S.A.</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">CUIT:</span>
                    <span className="text-gray-900 font-medium">30-12345678-9</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Registro REPROCANN:</span>
                    <span className="text-gray-900 font-medium">REP-2025-0042</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Ubicación:</span>
                    <span className="text-gray-900 font-medium">Buenos Aires, Argentina</span>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3">Información del Reporte</h3>
                <div className="space-y-2 text-xs md:text-sm">
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Periodo:</span>
                    <span className="text-gray-900 font-medium">01 Mar 2026 - 26 Abr 2026</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Fecha de Emisión:</span>
                    <span className="text-gray-900 font-medium">26 Abr 2026</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Lotes Incluidos:</span>
                    <span className="text-gray-900 font-medium">5 lotes activos</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 md:w-40">Certificación:</span>
                    <span className="text-green-600 font-medium">✓ GlobalGAP v5.4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contenido del Reporte */}
          <div className="space-y-4 md:space-y-6 lg:space-y-8">
            <section>
              <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-3 md:mb-4">1. Resumen Ejecutivo</h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                Durante el periodo auditado, se han monitoreado 5 lotes de producción de cannabis medicinal
                con un total de 235 plantas. El sistema SIMAPA ha registrado más de 2.8 millones de datos
                ambientales mediante 8 nodos de telemetría distribuidos, garantizando la trazabilidad completa
                desde la siembra hasta la cosecha estimada.
              </p>
            </section>

            <section>
              <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-3 md:mb-4">2. Condiciones Ambientales Controladas</h3>
              <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
                <div className="flex-1 p-3 md:p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-xs md:text-sm text-gray-600 mb-1">Temperatura Promedio</p>
                  <p className="text-2xl md:text-3xl font-bold text-orange-600">24.2°C</p>
                  <p className="text-xs text-gray-500 mt-1">Rango óptimo: 22-26°C</p>
                </div>
                <div className="flex-1 p-3 md:p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs md:text-sm text-gray-600 mb-1">Humedad Relativa</p>
                  <p className="text-2xl md:text-3xl font-bold text-blue-600">64.8%</p>
                  <p className="text-xs text-gray-500 mt-1">Rango óptimo: 55-70%</p>
                </div>
                <div className="flex-1 p-3 md:p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-xs md:text-sm text-gray-600 mb-1">pH del Sustrato</p>
                  <p className="text-2xl md:text-3xl font-bold text-green-600">6.2</p>
                  <p className="text-xs text-gray-500 mt-1">Rango óptimo: 6.0-6.5</p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-3 md:mb-4">3. Trazabilidad de Lotes</h3>
              <div className="overflow-x-auto border border-gray-300 rounded-lg">
                <div className="min-w-[500px] md:min-w-0">
                <table className="w-full text-xs md:text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-left font-semibold text-gray-900">ID Lote</th>
                      <th className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-left font-semibold text-gray-900">Genética</th>
                      <th className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-left font-semibold text-gray-900">Plantas</th>
                      <th className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-left font-semibold text-gray-900">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">LOTE-2026-A-001</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">Purple Haze</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">50</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-green-600">✓ En floración</td></tr>
                    <tr><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">LOTE-2026-B-002</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">OG Kush</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">45</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-green-600">✓ Vegetativo</td></tr>
                    <tr><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">LOTE-2026-C-003</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">White Widow</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3">48</td><td className="px-2 md:px-3 lg:px-4 py-2 md:py-3 text-green-600">✓ En floración</td></tr>
                  </tbody>
                </table>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-3 md:mb-4">4. Intervenciones Registradas</h3>
              <p className="text-sm md:text-base text-gray-700 mb-3">
                Total de intervenciones manuales documentadas en el Libro de Campo Digital: <strong>47 registros</strong>
              </p>
              <ul className="list-disc list-inside text-sm md:text-base text-gray-700 space-y-1">
                <li>Podas: 12 intervenciones</li>
                <li>Fertilizaciones: 18 intervenciones</li>
                <li>Controles de plagas: 8 intervenciones</li>
                <li>Siembras: 5 intervenciones</li>
                <li>Otras: 4 intervenciones</li>
              </ul>
            </section>

            <div className="pt-4 md:pt-6 lg:pt-8 border-t border-gray-300 mt-6 md:mt-8 lg:mt-12">
              <div className="flex flex-col md:flex-row gap-4 md:gap-6 lg:gap-8">
                <div className="flex-1">
                  <p className="text-xs md:text-sm text-gray-600 mb-2">Firma Digital del Sistema</p>
                  <div className="p-3 md:p-4 bg-gray-100 border border-gray-300 rounded-lg font-mono text-xs text-gray-700">
                    SHA256: 8E3A7B2C...F4D9E1A8
                  </div>
                </div>
                <div className="flex-1 text-left md:text-right">
                  <p className="text-xs md:text-sm text-gray-600 mb-2">Generado por</p>
                  <p className="text-sm md:text-base font-semibold text-gray-900">SIMAPA v2.3.1</p>
                  <p className="text-xs text-gray-500">Sistema Integral de Monitoreo Agrícola</p>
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
