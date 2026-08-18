import { ThumbsUp, ThumbsDown, MessageSquare, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface RetroalimentacionMLProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function RetroalimentacionML({ onNavigate, onGoBack, canGoBack }: RetroalimentacionMLProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Retroalimentación ML"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 md:mb-2 leading-relaxed">Retroalimentación del Modelo</h1>
        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8 leading-relaxed break-words">Interfaz para validar la precisión de las predicciones del Machine Learning</p>

        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg md:rounded-xl p-3 md:p-4 lg:p-6 mb-4 md:mb-6 lg:mb-8">
          <div className="flex items-start gap-2 md:gap-3 lg:gap-4">
            <div className="p-2 md:p-2.5 lg:p-3 bg-purple-100 rounded-lg">
              <MessageSquare className="size-5 md:size-6 lg:size-8 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold text-purple-900 mb-1 md:mb-2 leading-relaxed">Tu retroalimentación mejora el modelo</h3>
              <p className="text-purple-800 text-xs md:text-sm break-words leading-relaxed">
                Cada vez que validas una predicción, el sistema de Machine Learning aprende y se vuelve más preciso.
                Esto ayuda a optimizar las futuras recomendaciones para todos los cultivos.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 md:space-y-6">
          {[
            { id: 1, prediccion: 'Estrés Hídrico en Lote B', fecha: '15 Abr 2026', estado: 'pendiente', real: null },
            { id: 2, prediccion: 'Riesgo de Hongos en Lote C', fecha: '14 Abr 2026', estado: 'confirmado', real: true },
            { id: 3, prediccion: 'Temperatura Alta en Lote A', fecha: '13 Abr 2026', estado: 'falso-positivo', real: false },
            { id: 4, prediccion: 'pH Bajo en Lote E', fecha: '12 Abr 2026', estado: 'confirmado', real: true },
            { id: 5, prediccion: 'Deficiencia Nutricional en Lote D', fecha: '11 Abr 2026', estado: 'pendiente', real: null },
          ].map((pred) => (
            <div key={pred.id} className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                    <h3 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900">{pred.prediccion}</h3>
                    {pred.estado === 'confirmado' && (
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                        Confirmado
                      </span>
                    )}
                    {pred.estado === 'falso-positivo' && (
                      <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                        Falso Positivo
                      </span>
                    )}
                    {pred.estado === 'pendiente' && (
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
                        Pendiente Validación
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">Predicción generada: {pred.fecha}</p>

                  {pred.estado === 'pendiente' && (
                    <div className="mt-3 md:mt-4 p-3 md:p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs md:text-sm font-medium text-gray-900 mb-2 md:mb-3">¿Se cumplió esta predicción?</p>
                      <div className="flex flex-col md:flex-row gap-2 md:gap-3">
                        <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
                          <ThumbsUp className="size-4 md:size-5" />
                          Sí, fue correcta
                        </button>
                        <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2">
                          <ThumbsDown className="size-4 md:size-5" />
                          No, fue incorrecta
                        </button>
                      </div>
                      <div className="mt-3 md:mt-4">
                        <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                          Comentarios adicionales (opcional)
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Agrega cualquier observación que ayude a mejorar el modelo..."
                          className="w-full px-3 py-2 md:px-4 md:py-2.5 border border-gray-300 rounded-lg text-xs md:text-sm"
                        ></textarea>
                      </div>
                    </div>
                  )}

                  {pred.estado !== 'pendiente' && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">
                        {pred.real
                          ? '✓ Predicción validada como correcta. El modelo ha sido actualizado.'
                          : '✗ Marcada como falso positivo. El modelo ha sido ajustado para reducir este tipo de errores.'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 md:mt-6 lg:mt-8 bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 lg:p-6">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Estadísticas del Modelo</h3>
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
            <div className="flex-1 text-center">
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-green-600">124</p>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Predicciones Correctas</p>
            </div>
            <div className="flex-1 text-center">
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-red-600">18</p>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Falsos Positivos</p>
            </div>
            <div className="flex-1 text-center">
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">87%</p>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Precisión Global</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
