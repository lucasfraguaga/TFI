import { Settings, Save, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface ConfiguracionUmbralesProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function ConfiguracionUmbrales({ onNavigate, onGoBack, canGoBack }: ConfiguracionUmbralesProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(12)}
        showBackButton={true}
        title="Umbrales"
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(12)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 md:mb-2 leading-relaxed">Configuración de Umbrales Críticos</h1>
        <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8 leading-relaxed">Definición manual de límites para disparar alertas inmediatas</p>

        <div className="space-y-4">
          {['Temperatura', 'Humedad Relativa', 'Humedad del Suelo', 'Luminosidad', 'pH', 'Conductividad Eléctrica'].map((variable, idx) => (
            <div key={variable} className="bg-white rounded-lg shadow p-4">
              <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2 leading-relaxed">
                <Settings className="size-5 text-green-600" />
                {variable}
              </h3>
              {/* Slider con handles grandes */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-3 leading-relaxed">Rango</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-3 rounded-lg bg-gray-200"
                />
              </div>
              {/* Flex 2 columnas 50/50 para inputs min/max con gap exacto 12px */}
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2 leading-relaxed">Mínimo</label>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue={idx === 0 ? "18" : idx === 1 ? "40" : idx === 2 ? "30" : idx === 3 ? "200" : idx === 4 ? "5.5" : "1.0"}
                    placeholder="Mín"
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">
                    {idx === 0 ? "Float (°C)" : idx === 1 || idx === 2 ? "Integer (%)" : idx === 3 ? "Integer (lux)" : idx === 4 ? "Float" : "Float (mS/cm)"}
                  </span>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2 leading-relaxed">Máximo</label>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue={idx === 0 ? "32" : idx === 1 ? "85" : idx === 2 ? "80" : idx === 3 ? "1200" : idx === 4 ? "7.2" : "2.8"}
                    placeholder="Máx"
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">
                    {idx === 0 ? "Float (°C)" : idx === 1 || idx === 2 ? "Integer (%)" : idx === 3 ? "Integer (lux)" : idx === 4 ? "Float" : "Float (mS/cm)"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-4 md:mt-6 lg:mt-8">
          <button className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
            <Save className="size-4 md:size-5" />
            Guardar Configuración
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
