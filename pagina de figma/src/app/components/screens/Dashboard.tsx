import { Activity, AlertTriangle, CheckCircle2, Leaf, ArrowRight, LogOut, Bell, ChevronRight } from 'lucide-react';
import { MobileHeader } from '../ui/MobileHeader';

interface DashboardProps {
  onNavigate?: (screenId: number) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export function Dashboard({ onNavigate, onGoBack, canGoBack }: DashboardProps) {
  const navItems = [
    { id: 4, name: 'Perfil', short: 'Perfil', icon: Activity },
    { id: 5, name: 'Nodos', short: 'Nodos', icon: Activity },
    { id: 6, name: 'Asistente', short: 'Asistente', icon: Activity },
    { id: 7, name: 'Telemetría', short: 'Telemetría', icon: Activity },
    { id: 8, name: 'Gráficos', short: 'Gráficos', icon: Activity },
    { id: 9, name: 'Comparativa', short: 'Comparativa', icon: Activity },
    { id: 10, name: 'Sustrato', short: 'Sustrato', icon: Activity },
    { id: 15, name: 'Retro ML', short: 'Retro ML', icon: Activity },
    { id: 12, name: 'Alertas', short: 'Alertas', icon: AlertTriangle },
    { id: 22, name: 'Auditoría', short: 'Auditoría', icon: CheckCircle2 },
  ];

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <MobileHeader
        showBackButton={false}
        title="Dashboard"
        onMenuToggle={() => onNavigate?.(4)}
      />
      <div className="flex-1 overflow-auto px-4 md:px-0">
      <div className="max-w-7xl mx-auto">
        {/* Header Desktop - Ultra Compacto */}
        <div className="hidden md:block bg-gradient-to-r from-green-600 to-green-500 text-white p-2 md:p-4 lg:p-6">
          <div className="flex items-center justify-between mb-2 md:mb-3">
            <div>
              <h1 className="text-lg md:text-2xl lg:text-3xl font-bold">Dashboard</h1>
              <p className="text-[10px] md:text-xs text-green-100 mt-0.5">SIMAPA</p>
            </div>
            <div className="flex items-center gap-1.5 md:gap-3">
              {/* Ícono de campana con badge de notificaciones */}
              <button
                onClick={() => onNavigate?.(12)}
                className="relative p-1.5 md:p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Notificaciones"
              >
                <Bell className="size-4 md:size-5 lg:size-6 text-white" />
                <span className="absolute top-0 right-0 flex size-3.5 md:size-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex items-center justify-center rounded-full size-3.5 md:size-5 bg-red-500 text-white text-[8px] md:text-xs font-bold">3</span>
                </span>
              </button>
              {/* Botón Cerrar Sesión */}
              {onNavigate && (
                <button
                  onClick={() => onNavigate(1)}
                  className="flex items-center gap-1 md:gap-1.5 px-2 py-1 md:px-4 md:py-2 lg:px-6 lg:py-3 bg-white/20 hover:bg-white/30 rounded-lg text-xs md:text-sm lg:text-base font-medium transition-colors"
                >
                  <LogOut className="size-3 md:size-4 lg:size-5" />
                  <span className="hidden md:inline">Cerrar Sesión</span>
                  <span className="md:hidden">Salir</span>
                </button>
              )}
            </div>
          </div>

          {/* Stats Ultra Compactos */}
          <div className="flex gap-3 md:gap-3 lg:gap-4">
            <div className="flex-1 bg-white/10 backdrop-blur rounded-lg p-3 md:p-3 lg:p-4 flex flex-col items-center justify-center min-h-[64px]">
              <div className="flex items-center justify-center gap-1 md:gap-2 mb-1">
                <Activity className="size-3 md:size-4 lg:size-5 text-green-100" />
                <p className="text-sm md:text-xl lg:text-2xl font-bold">8</p>
              </div>
              <p className="text-[10px] md:text-xs lg:text-sm text-green-100 text-center">Nodos</p>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur rounded-lg p-3 md:p-3 lg:p-4 flex flex-col items-center justify-center min-h-[64px]">
              <div className="flex items-center justify-center gap-1 md:gap-2 mb-1">
                <Leaf className="size-3 md:size-4 lg:size-5 text-green-100" />
                <p className="text-sm md:text-xl lg:text-2xl font-bold">5</p>
              </div>
              <p className="text-[10px] md:text-xs lg:text-sm text-green-100 text-center">Lotes</p>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur rounded-lg p-3 md:p-3 lg:p-4 flex flex-col items-center justify-center min-h-[64px]">
              <div className="flex items-center justify-center gap-1 md:gap-2 mb-1">
                <AlertTriangle className="size-3 md:size-4 lg:size-5 text-yellow-300" />
                <p className="text-sm md:text-xl lg:text-2xl font-bold">3</p>
              </div>
              <p className="text-[10px] md:text-xs lg:text-sm text-green-100 text-center">Alertas</p>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur rounded-lg p-3 md:p-3 lg:p-4 flex flex-col items-center justify-center min-h-[64px]">
              <div className="flex items-center justify-center gap-1 md:gap-2 mb-1">
                <CheckCircle2 className="size-3 md:size-4 lg:size-5 text-green-100" />
                <p className="text-sm md:text-xl lg:text-2xl font-bold">4.8</p>
              </div>
              <p className="text-[10px] md:text-xs lg:text-sm text-green-100 text-center">Rating</p>
            </div>
          </div>
        </div>

        {/* Alertas Recientes - Ultra Compacto */}
        <div className="py-3 md:p-4 lg:p-6 space-y-2 md:space-y-4">
          <h2 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900">Alertas Recientes</h2>

          <div className="space-y-1.5 md:space-y-3">
            <div className="bg-red-50 border-l-4 border-red-500 p-3 md:p-4 rounded-lg md:rounded-xl">
              <p className="text-xs md:text-sm lg:text-base font-medium text-red-900 break-words leading-relaxed">Temperatura Alta - Lote B</p>
              <p className="text-[10px] md:text-xs lg:text-sm text-red-700 mt-0.5 leading-tight">Hace 15 min</p>
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 md:p-4 rounded-lg md:rounded-xl">
              <p className="text-xs md:text-sm lg:text-base font-medium text-yellow-900 break-words leading-relaxed">Humedad Baja - Lote C</p>
              <p className="text-[10px] md:text-xs lg:text-sm text-yellow-700 mt-0.5 leading-tight">Hace 1 hora</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 md:p-4 rounded-lg md:rounded-xl">
              <p className="text-xs md:text-sm lg:text-base font-medium text-blue-900 break-words leading-relaxed">Riego Programado</p>
              <p className="text-[10px] md:text-xs lg:text-sm text-blue-700 mt-0.5 leading-tight">En 2 horas</p>
            </div>
          </div>
        </div>

        {/* Navegación Principal - Lista vertical en móvil, grid en desktop */}
        <div className="py-3 md:p-4 lg:p-6">
          <h2 className="text-sm md:text-base lg:text-lg font-semibold text-gray-900 mb-3 md:mb-4 lg:mb-6">Módulos del Sistema</h2>

          {/* Lista vertical para móvil */}
          <div className="md:hidden space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate?.(item.id)}
                  className="w-full flex items-center gap-4 p-4 bg-white hover:bg-green-50 border border-gray-200 hover:border-green-500 rounded-lg shadow-sm active:scale-98 transition-all min-h-[48px]"
                >
                  <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                    <Icon className="size-8 text-green-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-base font-bold text-gray-900 leading-relaxed">
                      {item.name}
                    </p>
                  </div>
                  <ChevronRight className="size-5 text-gray-400 flex-shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Grid para desktop (sin cambios) */}
          <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate?.(item.id)}
                  className="flex flex-col items-center justify-center gap-2 p-4 lg:p-6 bg-white hover:bg-green-50 border border-gray-200 hover:border-green-500 rounded-xl shadow-lg transition-all group"
                >
                  <div className="p-2.5 lg:p-3 bg-green-100 group-hover:bg-green-200 rounded-lg transition-colors">
                    <Icon className="size-5 lg:size-6 text-green-600" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm lg:text-base font-medium text-gray-900 group-hover:text-green-700">
                      {item.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Estado del Sistema - Ultra Compacto */}
        <div className="py-3 md:p-4 lg:p-6 pb-4 md:pb-6 lg:pb-8">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg md:rounded-xl p-2 md:p-4 lg:p-6">
            <div className="flex items-center gap-1.5 md:gap-3">
              <div className="flex-shrink-0 p-1.5 md:p-2 bg-green-100 rounded-lg">
                <CheckCircle2 className="size-4 md:size-5 lg:size-6 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm lg:text-base font-semibold text-green-900">Sistema Operativo</p>
                <p className="text-[10px] md:text-xs lg:text-sm text-green-700 mt-0.5">
                  Todos los sistemas funcionando correctamente
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
