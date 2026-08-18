import { Leaf, Save, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface ParametrosGeneticaProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function ParametrosGenetica({ onNavigate, onGoBack, canGoBack }: ParametrosGeneticaProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Parámetros Genética"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 leading-relaxed">Configuración de Parámetros por Genética</h1>
        <p className="text-xs md:text-sm lg:text-base text-gray-600 mb-4 md:mb-6 lg:mb-8 leading-relaxed break-words">Ajuste de perfiles específicos según la variedad de cannabis cultivada</p>

        <div className="flex flex-wrap gap-2 md:gap-4 lg:gap-6">
          {[
            { nombre: 'Purple Haze', tipo: 'Sativa', fase: 'Floración', color: 'purple' },
            { nombre: 'OG Kush', tipo: 'Híbrida', fase: 'Vegetativo', color: 'green' },
            { nombre: 'White Widow', tipo: 'Híbrida', fase: 'Floración', color: 'blue' },
            { nombre: 'Northern Lights', tipo: 'Indica', fase: 'Floración', color: 'indigo' },
            { nombre: 'Sour Diesel', tipo: 'Sativa', fase: 'Vegetativo', color: 'orange' },
            { nombre: 'Amnesia Haze', tipo: 'Sativa', fase: 'Vegetativo', color: 'yellow' },
          ].map((genetica) => (
            <div key={genetica.nombre} className="flex-1 min-w-[calc(50%-4px)] md:min-w-[calc(50%-8px)] lg:min-w-[calc(33.333%-16px)] bg-white rounded-lg md:rounded-xl shadow md:shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <div className={`h-2 md:h-3 bg-gradient-to-r from-${genetica.color}-500 to-${genetica.color}-600 rounded-t-lg md:rounded-t-xl`}></div>
              <div className="p-3 md:p-4 lg:p-6">
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                  <div className={`p-2 bg-${genetica.color}-100 rounded-lg`}>
                    <Leaf className={`size-4 md:size-5 lg:size-6 text-${genetica.color}-600`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm md:text-base text-gray-900">{genetica.nombre}</h3>
                    <p className="text-xs md:text-sm text-gray-600">{genetica.tipo}</p>
                  </div>
                </div>
                <div className="space-y-2 text-xs md:text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fase:</span>
                    <span className="font-medium text-gray-900">{genetica.fase}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Temp. Óptima:</span>
                    <span className="font-medium text-gray-900">22-26°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Humedad:</span>
                    <span className="font-medium text-gray-900">55-65%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">pH:</span>
                    <span className="font-medium text-gray-900">6.0-6.5</span>
                  </div>
                </div>
                <button className="w-full mt-3 md:mt-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-xs md:text-sm font-medium">
                  Editar Parámetros
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 md:mt-6 lg:mt-8 bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-6">
          <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Crear Nueva Configuración</h3>
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
            <div className="flex-1">
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Nombre de la Genética</label>
              <input type="text" placeholder="Ej: Blue Dream" className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg text-sm md:text-base" />
            </div>
            <div className="flex-1">
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">Tipo</label>
              <select className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg text-sm md:text-base">
                <option>Sativa</option>
                <option>Indica</option>
                <option>Híbrida</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end mt-4 md:mt-6">
            <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 text-sm md:text-base">
              <Save className="size-4 md:size-5" />
              Guardar Nueva Genética
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
