import { User, Mail, Phone, Lock, Bell, Shield, Save, ArrowLeft } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface PerfilUsuarioProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function PerfilUsuario({ onNavigate, onGoBack, canGoBack }: PerfilUsuarioProps) {
  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        onBack={() => onNavigate?.(3)}
        showBackButton={true}
        title="Perfil de Usuario"
        onMenuToggle={() => onNavigate?.(1)}
      />
      <div className="flex-1 overflow-auto p-2 md:p-4 lg:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Botón Volver - Solo desktop */}
        <button
          onClick={() => onNavigate?.(3)}
          className="hidden md:flex mb-2 md:mb-3 items-center gap-1.5 md:gap-2 text-xs md:text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="size-4 md:size-5" />
          <span className="font-medium">Volver</span>
        </button>

        <h1 className="text-lg md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">Perfil de Usuario</h1>
        <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-6">Configuración de preferencias y gestión de credenciales</p>

        <div className="flex flex-col lg:flex-row gap-3 md:gap-6">
          {/* Panel izquierdo - Foto y datos básicos */}
          <div className="flex-none lg:w-1/3 space-y-3 md:space-y-6">
            <div className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center size-20 md:size-32 bg-green-100 rounded-full mb-2 md:mb-4">
                  <User className="size-10 md:size-16 text-green-600" />
                </div>
                <h2 className="text-base md:text-xl font-bold text-gray-900">Juan Pérez</h2>
                <p className="text-xs md:text-sm text-gray-600">Administrador</p>
                <button className="mt-2 md:mt-4 px-3 py-1.5 md:px-4 md:py-2 bg-green-600 text-white rounded-lg text-xs md:text-sm hover:bg-green-700 transition-colors">
                  Cambiar Foto
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-6">
              <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-2 md:mb-4">Estadísticas</h3>
              <div className="space-y-2 md:space-y-3">
                <div className="flex justify-between">
                  <span className="text-xs md:text-sm text-gray-600">Lotes asignados</span>
                  <span className="text-xs md:text-sm font-medium text-gray-900">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs md:text-sm text-gray-600">Nodos configurados</span>
                  <span className="text-xs md:text-sm font-medium text-gray-900">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs md:text-sm text-gray-600">Alertas revisadas</span>
                  <span className="text-xs md:text-sm font-medium text-gray-900">127</span>
                </div>
              </div>
            </div>
          </div>

          {/* Panel derecho - Configuración */}
          <div className="flex-1 space-y-6">
            <div className="bg-white rounded-xl shadow p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4 md:mb-6 flex items-center gap-2">
                <User className="size-5 text-green-600" />
                Información Personal
              </h3>
              <div className="flex flex-wrap gap-4 md:gap-6">
                <div className="flex-1 min-w-[calc(50%-8px)] md:min-w-0">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    defaultValue="Juan"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="flex-1 min-w-[calc(50%-8px)] md:min-w-0">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Apellido</label>
                  <input
                    type="text"
                    defaultValue="Pérez"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="flex-1 min-w-[calc(50%-8px)] md:min-w-0">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="juan.perez@empresa.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="flex-1 min-w-[calc(50%-8px)] md:min-w-0">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input
                    type="tel"
                    defaultValue="+54 9 11 1234-5678"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4 md:mb-6 flex items-center gap-2">
                <Lock className="size-5 text-green-600" />
                Seguridad
              </h3>
              <div className="space-y-4 md:space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contraseña Actual</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nueva Contraseña</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirmar Contraseña</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <Shield className="size-5 text-blue-600" />
                  <p className="text-sm text-blue-900">La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas, minúsculas y números</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4 md:mb-6 flex items-center gap-2">
                <Bell className="size-5 text-green-600" />
                Preferencias de Notificaciones
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Alertas por Email</p>
                    <p className="text-sm text-gray-600">Recibir notificaciones de alertas críticas por correo</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Reportes Semanales</p>
                    <p className="text-sm text-gray-600">Resumen semanal de métricas de cultivo</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Notificaciones Push</p>
                    <p className="text-sm text-gray-600">Alertas instantáneas en el navegador</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-end gap-3 md:gap-4">
              <button className="w-full md:w-auto px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Cancelar
              </button>
              <button className="w-full md:w-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                <Save className="size-5" />
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
