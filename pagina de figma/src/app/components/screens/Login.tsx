import { Lock, Mail, Leaf, ArrowRight } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface LoginProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function Login({ onNavigate, onGoBack, canGoBack }: LoginProps) {
  return (
    <div className="size-full flex flex-col bg-gradient-to-br from-green-50 to-emerald-50">
      <MobileHeader
        showBackButton={false}
        title="SIMAPA"
      />
      <div className="flex-1 flex items-center justify-center p-3 md:p-4">
      <div className="w-full max-w-md">
        <div className="p-4 md:p-6 lg:p-8 bg-white rounded-lg md:rounded-xl lg:rounded-2xl shadow md:shadow-lg lg:shadow-xl">
        <div className="text-center mb-4 md:mb-6 lg:mb-8">
          <div className="inline-flex items-center justify-center size-12 md:size-14 lg:size-16 bg-green-100 rounded-full mb-3 md:mb-4">
            <Leaf className="size-6 md:size-7 lg:size-8 text-green-600" />
          </div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">SIMAPA</h1>
          <p className="text-gray-600 text-sm md:text-base mt-1">Sistema de Monitoreo Agrícola</p>
        </div>

        <form className="space-y-3 md:space-y-4 lg:space-y-6">
          <div>
            <label className="block text-sm md:text-base font-medium text-gray-700 mb-1.5 md:mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 md:size-5 text-gray-400" />
              <input
                type="email"
                placeholder="usuario@ejemplo.com"
                className="w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm md:text-base font-medium text-gray-700 mb-1.5 md:mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 md:size-5 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-0">
            <label className="flex items-center">
              <input type="checkbox" className="size-4 md:size-4 text-green-600 rounded" />
              <span className="ml-2 text-sm md:text-base text-gray-600">Recordarme</span>
            </label>
            <a href="#" className="text-sm md:text-base text-green-600 hover:text-green-700">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.(3)}
            className="w-full bg-green-600 text-white py-2.5 md:py-3 rounded-lg text-sm md:text-base font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
          >
            Ir al Dashboard
            <ArrowRight className="size-4 md:size-5" />
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate?.(2)}
              className="text-sm md:text-base text-green-600 font-medium hover:text-green-700"
            >
              ¿No tienes cuenta? Registrarse
            </button>
          </div>
        </form>

        <div className="mt-4 md:mt-6 lg:mt-8 pt-4 md:pt-6 border-t border-gray-200">
          <p className="text-xs md:text-sm text-center text-gray-500 leading-relaxed">
            Acceso restringido para la seguridad de los datos de cultivo
          </p>
        </div>
      </div>
      </div>
      </div>
    </div>
  );
}
