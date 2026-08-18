import { Building2, MapPin, Phone, FileText, User, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface RegistroEmpresaProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function RegistroEmpresa({ onNavigate, onGoBack, canGoBack }: RegistroEmpresaProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(1)}
        showBackButton={false}
        title="Registro"
      />
      <div className="flex-1 overflow-auto p-3 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg md:rounded-xl shadow md:shadow-lg p-3 md:p-6 lg:p-8">
          <div className="mb-3 md:mb-6 lg:mb-8">
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">Registro de Empresa/Cultivo</h1>
            <p className="text-gray-600 mt-1 md:mt-2 text-sm md:text-base">Alta de datos del productor y vinculación con registro REPROCANN</p>
          </div>

          <form className="space-y-4 md:space-y-6 lg:space-y-8">
            {/* Datos de la Empresa */}
            <div>
              <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
                <Building2 className="size-4 md:size-5 lg:size-6 text-green-600" />
                Datos de la Empresa
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-6">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Razón Social
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre de la empresa"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    CUIT
                  </label>
                  <input
                    type="text"
                    placeholder="XX-XXXXXXXX-X"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Integer/String</span>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="+54 9 11 XXXX-XXXX"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Dirección
                  </label>
                  <input
                    type="text"
                    placeholder="Calle, número, localidad, provincia"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                </div>
              </div>
            </div>

            {/* Datos del Responsable */}
            <div>
              <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
                <User className="size-4 md:size-5 lg:size-6 text-green-600" />
                Responsable Técnico y Credenciales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-6">
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre y apellido"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    DNI
                  </label>
                  <input
                    type="text"
                    placeholder="XX.XXX.XXX"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Integer</span>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="responsable@empresa.com"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Email</span>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Password</span>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Confirmar Contraseña
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Password</span>
                </div>
              </div>
            </div>

            {/* Vinculación REPROCANN */}
            <div>
              <h2 className="text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 md:mb-4 flex items-center gap-2">
                <FileText className="size-4 md:size-5 lg:size-6 text-green-600" />
                Vinculación REPROCANN
              </h2>
              <div className="space-y-3 md:space-y-4 lg:space-y-6">
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Número de Registro REPROCANN
                  </label>
                  <input
                    type="text"
                    placeholder="XXXXX-XXXX-XXXX"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">String</span>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Tipo de Cultivo Autorizado
                  </label>
                  <select className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]">
                    <option>Seleccionar...</option>
                    <option>Cannabis Medicinal - Investigación</option>
                    <option>Cannabis Medicinal - Producción</option>
                    <option>Cannabis Industrial - Cáñamo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                    Superficie Autorizada (m²)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-3 py-3 md:px-4 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[44px]"
                  />
                  <span className="block mt-1 text-[10px] text-gray-500 leading-tight">Integer (m²)</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-end gap-2 md:gap-3 lg:gap-4 pt-4 md:pt-6 border-t">
              <button
                type="button"
                onClick={() => onNavigate?.(1)}
                className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.(3)}
                className="w-full md:w-auto px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Registrar Empresa
              </button>
            </div>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
