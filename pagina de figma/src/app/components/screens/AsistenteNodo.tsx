import { useState } from 'react';
import { Wifi, MapPin, CheckCircle2, Settings, Cpu, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface AsistenteNodoProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function AsistenteNodo({ onNavigate, onGoBack, canGoBack }: AsistenteNodoProps) {
  const [paso, setPaso] = useState(1);

  const pasos = [
    'Conexión WiFi',
    'Identificación',
    'Ubicación',
    'Calibración',
    'Confirmación'
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Asistente de Nodo"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-3 md:mb-4 items-center gap-2 text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <div className="mb-4 md:mb-6 lg:mb-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-relaxed">Asistente de Alta de Nuevo Nodo</h1>
          <p className="text-xs md:text-sm lg:text-base text-gray-600 mt-1 leading-relaxed break-words">Guía paso a paso para la vinculación de equipos al servidor</p>
        </div>

        {/* Stepper - Horizontal en desktop, vertical en móvil */}
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-4 lg:p-8 mb-4 md:mb-6 lg:mb-8">
          {/* Stepper desktop - horizontal */}
          <div className="hidden md:flex items-center justify-between mb-4 md:mb-6 lg:mb-8">
            {pasos.map((nombre, index) => (
              <div key={index} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div className={`size-8 lg:size-12 rounded-full flex items-center justify-center font-bold mb-2 text-sm lg:text-base ${
                    index + 1 < paso ? 'bg-green-600 text-white' :
                    index + 1 === paso ? 'bg-green-600 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {index + 1 < paso ? <CheckCircle2 className="size-4 lg:size-6" /> : index + 1}
                  </div>
                  <p className={`text-sm font-medium ${
                    index + 1 === paso ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {nombre}
                  </p>
                </div>
                {index < pasos.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 ${
                    index + 1 < paso ? 'bg-green-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          {/* Stepper móvil - vertical */}
          <div className="md:hidden mb-4">
            {pasos.map((nombre, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className={`size-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index + 1 < paso ? 'bg-green-600 text-white' :
                    index + 1 === paso ? 'bg-green-600 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {index + 1 < paso ? <CheckCircle2 className="size-4" /> : index + 1}
                  </div>
                  {index < pasos.length - 1 && (
                    <div className={`w-1 flex-1 my-1 min-h-[40px] ${
                      index + 1 < paso ? 'bg-green-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
                <div className="flex-1 pb-6">
                  <p className={`text-sm font-medium leading-8 ${
                    index + 1 === paso ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {nombre}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contenido del Paso */}
          <div className="min-h-64 md:min-h-80 lg:min-h-96">
            {paso === 1 && (
              <div className="space-y-3 md:space-y-4 lg:space-y-6">
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 lg:mb-6">
                  <div className="p-2 md:p-3 bg-blue-100 rounded-lg">
                    <Wifi className="size-4 md:size-6 lg:size-8 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900">Conexión WiFi</h2>
                    <p className="text-xs md:text-sm lg:text-base text-gray-600">Conecte el nodo a la red inalámbrica</p>
                  </div>
                </div>

                <div className="p-3 md:p-4 lg:p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-sm md:text-base text-blue-900 mb-2">Instrucciones:</h3>
                  <ol className="list-decimal list-inside space-y-1 md:space-y-2 text-xs md:text-sm text-blue-800">
                    <li>Encienda el nodo Wemos presionando el botón de encendido</li>
                    <li>Espere a que el LED azul parpadee indicando modo de configuración</li>
                    <li>Conecte su dispositivo a la red WiFi "SIMAPA-SETUP-XXXX"</li>
                    <li>Abra un navegador y vaya a 192.168.4.1</li>
                  </ol>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Nombre de Red WiFi (SSID)
                    </label>
                    <input
                      type="text"
                      placeholder="Seleccione o ingrese el SSID"
                      className="w-full px-3 py-3 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                    />
                    <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Contraseña WiFi
                    </label>
                    <input
                      type="password"
                      placeholder="Ingrese la contraseña de la red"
                      className="w-full px-3 py-3 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                    />
                    <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Password</span>
                  </div>
                  <button className="w-full py-2 md:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm md:text-base">
                    Probar Conexión
                  </button>
                </div>
              </div>
            )}

            {paso === 2 && (
              <div className="space-y-3 md:space-y-4 lg:space-y-6">
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 lg:mb-6">
                  <div className="p-2 md:p-3 bg-purple-100 rounded-lg">
                    <Cpu className="size-4 md:size-6 lg:size-8 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900">Identificación del Nodo</h2>
                    <p className="text-xs md:text-sm lg:text-base text-gray-600">Asigne un nombre y verifique el ID del hardware</p>
                  </div>
                </div>

                <div className="p-3 md:p-4 lg:p-6 bg-gray-100 rounded-lg">
                  <h3 className="font-semibold text-sm md:text-base text-gray-900 mb-3 md:mb-4">Hardware Detectado</h3>
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    <div className="flex-1 min-w-[calc(50%-6px)]">
                      <p className="text-xs md:text-sm text-gray-600">MAC Address</p>
                      <p className="font-mono font-medium text-xs md:text-sm lg:text-base text-gray-900">A4:CF:12:8E:5D:2A</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)]">
                      <p className="text-xs md:text-sm text-gray-600">Chip ID</p>
                      <p className="font-mono font-medium text-xs md:text-sm lg:text-base text-gray-900">0x8E5D2A</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)]">
                      <p className="text-xs md:text-sm text-gray-600">Firmware Version</p>
                      <p className="font-mono font-medium text-xs md:text-sm lg:text-base text-gray-900">v2.3.1</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)]">
                      <p className="text-xs md:text-sm text-gray-600">Sensores Detectados</p>
                      <p className="font-medium text-xs md:text-sm lg:text-base text-gray-900">DHT22, Soil Moisture</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      ID del Nodo (generado automáticamente)
                    </label>
                    <input
                      type="text"
                      defaultValue="WM-009"
                      disabled
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 text-sm md:text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Nombre Descriptivo
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: Nodo Zona E1"
                      className="w-full px-3 py-3 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                    />
                    <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                  </div>
                </div>
              </div>
            )}

            {paso === 3 && (
              <div className="space-y-3 md:space-y-4 lg:space-y-6">
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 lg:mb-6">
                  <div className="p-2 md:p-3 bg-green-100 rounded-lg">
                    <MapPin className="size-4 md:size-6 lg:size-8 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900">Ubicación Física</h2>
                    <p className="text-xs md:text-sm lg:text-base text-gray-600">Defina dónde estará instalado el nodo</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6">
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Lote
                    </label>
                    <select className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Seleccionar lote...</option>
                      <option>Lote A - Purple Haze</option>
                      <option>Lote B - OG Kush</option>
                      <option>Lote C - White Widow</option>
                      <option>Lote D - Northern Lights</option>
                      <option>Lote E - Sour Diesel</option>
                    </select>
                  </div>
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Sector
                    </label>
                    <select className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Seleccionar sector...</option>
                      <option>Sector 1 - Norte</option>
                      <option>Sector 2 - Sur</option>
                      <option>Sector 3 - Este</option>
                      <option>Sector 4 - Oeste</option>
                    </select>
                  </div>
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Altura de Instalación (cm)
                    </label>
                    <input
                      type="number"
                      placeholder="Ej: 150"
                      className="w-full px-3 py-3 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                    />
                    <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Integer (cm)</span>
                  </div>
                  <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                    <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                      Tipo de Montaje
                    </label>
                    <select className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Pared</option>
                      <option>Poste</option>
                      <option>Soporte aéreo</option>
                      <option>Suelo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Notas de Ubicación (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Cualquier información adicional sobre la ubicación del nodo..."
                    className="w-full px-3 py-3 md:px-4 md:py-3 border border-gray-300 rounded-lg text-sm md:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[88px]"
                  ></textarea>
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Text</span>
                </div>
              </div>
            )}

            {paso === 4 && (
              <div className="space-y-3 md:space-y-4 lg:space-y-6">
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 lg:mb-6">
                  <div className="p-2 md:p-3 bg-orange-100 rounded-lg">
                    <Settings className="size-4 md:size-6 lg:size-8 text-orange-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900">Calibración de Sensores</h2>
                    <p className="text-xs md:text-sm lg:text-base text-gray-600">Ajuste inicial de los sensores instalados</p>
                  </div>
                </div>

                <div className="p-3 md:p-4 lg:p-6 bg-orange-50 rounded-lg border border-orange-200 mb-3 md:mb-6">
                  <p className="text-sm md:text-base text-orange-900 font-medium">Lecturas Actuales (en vivo)</p>
                  <p className="text-xs md:text-sm text-orange-700 mt-1">Valores medidos por el nodo antes de la calibración</p>
                </div>

                <div className="flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6">
                  <div className="flex-1 p-3 md:p-4 lg:p-6 bg-white border-2 border-gray-300 rounded-lg">
                    <p className="text-xs md:text-sm text-gray-600 mb-2">Temperatura</p>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">23.5°C</p>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Offset"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-xs md:text-sm"
                    />
                  </div>
                  <div className="flex-1 p-3 md:p-4 lg:p-6 bg-white border-2 border-gray-300 rounded-lg">
                    <p className="text-xs md:text-sm text-gray-600 mb-2">Humedad Relativa</p>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">62.3%</p>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Offset"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-xs md:text-sm"
                    />
                  </div>
                  <div className="flex-1 p-3 md:p-4 lg:p-6 bg-white border-2 border-gray-300 rounded-lg">
                    <p className="text-xs md:text-sm text-gray-600 mb-2">Humedad Suelo</p>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">45%</p>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Offset"
                      className="w-full px-3 py-2 border border-gray-300 rounded text-xs md:text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-2 md:gap-4">
                  <button className="flex-1 py-2 md:py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm md:text-base">
                    Usar Valores por Defecto
                  </button>
                  <button className="flex-1 py-2 md:py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm md:text-base">
                    Ejecutar Autocalibración
                  </button>
                </div>
              </div>
            )}

            {paso === 5 && (
              <div className="space-y-3 md:space-y-4 lg:space-y-6">
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4 lg:mb-6">
                  <div className="p-2 md:p-3 bg-green-100 rounded-lg">
                    <CheckCircle2 className="size-4 md:size-6 lg:size-8 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-900">Confirmación</h2>
                    <p className="text-xs md:text-sm lg:text-base text-gray-600">Revise la configuración antes de finalizar</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 md:p-4 lg:p-6 space-y-3 md:space-y-4">
                  <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6">
                    <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-600">ID del Nodo</p>
                      <p className="text-base md:text-lg font-semibold text-gray-900">WM-009</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-600">Nombre</p>
                      <p className="text-base md:text-lg font-semibold text-gray-900">Nodo Zona E1</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-600">Ubicación</p>
                      <p className="text-base md:text-lg font-semibold text-gray-900">Lote E - Sector 1</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-600">Red WiFi</p>
                      <p className="text-base md:text-lg font-semibold text-gray-900">SIMAPA-CULTIVO-5G</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-600">MAC Address</p>
                      <p className="text-sm md:text-base lg:text-lg font-mono text-gray-900">A4:CF:12:8E:5D:2A</p>
                    </div>
                    <div className="flex-1 min-w-[calc(50%-6px)] md:min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-600">Sensores</p>
                      <p className="text-base md:text-lg font-semibold text-gray-900">Temperatura, Humedad, Suelo</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 md:p-4 lg:p-6 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="size-4 md:size-5 lg:size-6 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm md:text-base text-green-900">¿Todo correcto?</p>
                      <p className="text-xs md:text-sm text-green-700 mt-1">
                        Al confirmar, el nodo comenzará a enviar datos al servidor MQTT y estará disponible
                        para monitoreo en tiempo real.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Botones de Navegación */}
          <div className="flex flex-col md:flex-row justify-between gap-2 md:gap-3 mt-4 md:mt-6 lg:mt-8 pt-4 md:pt-6 lg:pt-8 border-t border-gray-200">
            <button
              onClick={() => setPaso(Math.max(1, paso - 1))}
              disabled={paso === 1}
              className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 border border-gray-300 rounded-lg text-sm md:text-base text-gray-700 hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Anterior
            </button>
            {paso < 5 ? (
              <button
                onClick={() => setPaso(Math.min(5, paso + 1))}
                className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base"
              >
                Siguiente
              </button>
            ) : (
              <button className="w-full md:w-auto px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm md:text-base">
                Finalizar y Activar Nodo
              </button>
            )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
