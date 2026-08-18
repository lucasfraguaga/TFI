import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Menu, Smartphone, Tablet, Monitor, ArrowLeft } from 'lucide-react';
import { Login } from './components/screens/Login';
import { RegistroEmpresa } from './components/screens/RegistroEmpresa';
import { Dashboard } from './components/screens/Dashboard';
import { PerfilUsuario } from './components/screens/PerfilUsuario';
import { GestionNodos } from './components/screens/GestionNodos';
import { AsistenteNodo } from './components/screens/AsistenteNodo';
import { TelemetriaReal } from './components/screens/TelemetriaReal';
import { GraficosHistoricos } from './components/screens/GraficosHistoricos';
import { ComparativaLotes } from './components/screens/ComparativaLotes';
import { SaludSustrato } from './components/screens/SaludSustrato';
import { ConfiguracionUmbrales } from './components/screens/ConfiguracionUmbrales';
import { CentroNotificaciones } from './components/screens/CentroNotificaciones';
import { AlertasInteligentes } from './components/screens/AlertasInteligentes';
import { Recomendaciones } from './components/screens/Recomendaciones';
import { RetroalimentacionML } from './components/screens/RetroalimentacionML';
import { ParametrosGenetica } from './components/screens/ParametrosGenetica';
import { LibroCampo } from './components/screens/LibroCampo';
import { GestionLotes } from './components/screens/GestionLotes';
import { ConfiguradorReportes } from './components/screens/ConfiguradorReportes';
import { PrevisualizacionGlobalGAP } from './components/screens/PrevisualizacionGlobalGAP';
import { ExportacionDatos } from './components/screens/ExportacionDatos';
import { Auditoria } from './components/screens/Auditoria';

type ViewportType = 'mobile' | 'web' | 'desktop';

const viewports = {
  mobile: { width: '390px', icon: Smartphone, label: 'Móvil' },
  web: { width: '1280px', icon: Monitor, label: 'Web' },
  desktop: { width: '100%', icon: Tablet, label: 'Escritorio' },
};

const screens = [
  { id: 1, name: 'Login', component: Login, module: 'Acceso y Configuración' },
  { id: 2, name: 'Registro de Empresa/Cultivo', component: RegistroEmpresa, module: 'Acceso y Configuración' },
  { id: 3, name: 'Dashboard Principal', component: Dashboard, module: 'Acceso y Configuración' },
  { id: 4, name: 'Perfil de Usuario', component: PerfilUsuario, module: 'Acceso y Configuración' },
  { id: 5, name: 'Gestión y Estado de Nodos', component: GestionNodos, module: 'Monitoreo e IoT' },
  { id: 6, name: 'Asistente de Alta de Nuevo Nodo', component: AsistenteNodo, module: 'Monitoreo e IoT' },
  { id: 7, name: 'Telemetría en Tiempo Real', component: TelemetriaReal, module: 'Monitoreo e IoT' },
  { id: 8, name: 'Gráficos Históricos Avanzados', component: GraficosHistoricos, module: 'Monitoreo e IoT' },
  { id: 9, name: 'Comparativa de Rendimiento entre Lotes', component: ComparativaLotes, module: 'Monitoreo e IoT' },
  { id: 10, name: 'Tablero de Salud del Sustrato', component: SaludSustrato, module: 'Monitoreo e IoT' },
  { id: 11, name: 'Configuración de Umbrales Críticos', component: ConfiguracionUmbrales, module: 'Alertas e Inteligencia' },
  { id: 12, name: 'Centro de Notificaciones', component: CentroNotificaciones, module: 'Alertas e Inteligencia' },
  { id: 13, name: 'Panel de Alertas Inteligentes (ML)', component: AlertasInteligentes, module: 'Alertas e Inteligencia' },
  { id: 14, name: 'Recomendaciones Accionables', component: Recomendaciones, module: 'Alertas e Inteligencia' },
  { id: 15, name: 'Retroalimentación del Modelo', component: RetroalimentacionML, module: 'Alertas e Inteligencia' },
  { id: 16, name: 'Configuración de Parámetros por Genética', component: ParametrosGenetica, module: 'Alertas e Inteligencia' },
  { id: 17, name: 'Libro de Campo Digital', component: LibroCampo, module: 'Trazabilidad GlobalGAP' },
  { id: 18, name: 'Gestión de Lotes y Trazabilidad', component: GestionLotes, module: 'Trazabilidad GlobalGAP' },
  { id: 19, name: 'Configurador de Reportes de Auditoría', component: ConfiguradorReportes, module: 'Trazabilidad GlobalGAP' },
  { id: 20, name: 'Previsualización de Reporte GlobalGAP', component: PrevisualizacionGlobalGAP, module: 'Trazabilidad GlobalGAP' },
  { id: 21, name: 'Exportación de Datos para Investigación', component: ExportacionDatos, module: 'Trazabilidad GlobalGAP' },
  { id: 22, name: 'Centro de Auditoría GlobalGAP', component: Auditoria, module: 'Trazabilidad GlobalGAP' },
];

// Configuración de navegación personalizada
const navigationMap: Record<number, number[]> = {
  1: [2, 3], // Login → Registro, Dashboard
  3: [4, 5, 6, 7, 8, 9, 10, 15, 12, 22], // Dashboard → Perfil, Gestión Nodos, Asistente, Telemetría, Gráficos, Comparativa, Salud, Retroalimentación, Notificaciones, Auditoría
  9: [16], // Comparativa Lotes → Parámetros Genética
  12: [11, 13, 14], // Centro Notificaciones → Config Umbrales, Alertas ML, Recomendaciones
  22: [20, 19, 21, 18, 17], // Auditoría → Previsualización, Configurador, Exportación, Gestión Lotes, Libro Campo
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [viewport, setViewport] = useState<ViewportType>('desktop');
  const [history, setHistory] = useState<number[]>([0]);

  const CurrentComponent = screens[currentScreen].component;
  const currentScreenId = screens[currentScreen].id;
  const availableNavigations = navigationMap[currentScreenId] || [];

  const handleNavigate = (screenId: number) => {
    const index = screens.findIndex(s => s.id === screenId);
    if (index !== -1) {
      setHistory(prev => [...prev, index]);
      setCurrentScreen(index);
    }
  };

  const handleGoBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const previousScreen = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setCurrentScreen(previousScreen);
    }
  };

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 to-green-600 text-white shadow-lg flex-shrink-0">
        <div className="px-3 md:px-6 py-2 md:py-4">
          <div className="flex items-center justify-between gap-2 mb-2 md:mb-0">
            <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1.5 md:p-2 hover:bg-green-600 rounded-lg transition-colors flex-shrink-0"
                title="Menú"
              >
                <Menu className="size-5 md:size-6" />
              </button>
              <div className="min-w-0">
                <h1 className="font-bold text-sm md:text-xl truncate">SIMAPA</h1>
                <p className="text-green-100 text-xs hidden lg:block">Sistema Integral de Monitoreo</p>
              </div>
            </div>

            {/* Viewport Selector */}
            <div className="flex items-center gap-1 bg-green-800/50 rounded-lg p-0.5 md:p-1 flex-shrink-0">
              {(Object.keys(viewports) as ViewportType[]).map((key) => {
                const ViewportIcon = viewports[key].icon;
                return (
                  <button
                    key={key}
                    onClick={() => setViewport(key)}
                    title={viewports[key].label}
                    className={`flex items-center justify-center gap-1 px-1.5 md:px-3 py-1 md:py-2 rounded-md transition-colors ${
                      viewport === key
                        ? 'bg-white text-green-700 font-medium'
                        : 'text-green-100 hover:bg-green-700/50'
                    }`}
                  >
                    <ViewportIcon className="size-3.5 md:size-4" />
                    <span className="text-xs hidden md:inline">{viewports[key].label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-center text-xs text-green-100 truncate">
            {currentScreen + 1}/{screens.length}: {screens[currentScreen].name}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Side Menu */}
        {showMenu && (
          <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
            <div className="p-4">
              <h2 className="font-bold text-lg mb-4 text-gray-900">Requisitos Funcionales</h2>
              {['Acceso y Configuración', 'Monitoreo e IoT', 'Alertas e Inteligencia', 'Trazabilidad GlobalGAP'].map((module, idx) => (
                <div key={module} className="mb-6">
                  <h3 className="font-semibold text-sm text-gray-600 mb-2 uppercase tracking-wide">
                    Módulo {idx + 1}: {module}
                  </h3>
                  <div className="space-y-1">
                    {screens
                      .filter(screen => screen.module === module)
                      .map((screen, screenIdx) => (
                        <button
                          key={screen.id}
                          onClick={() => {
                            setCurrentScreen(screens.indexOf(screen));
                            setShowMenu(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                            currentScreen === screens.indexOf(screen)
                              ? 'bg-green-100 text-green-800 font-medium'
                              : 'hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <span className="text-xs text-gray-500">{screen.id}.</span> {screen.name}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Screen Display */}
        <div className="flex-1 overflow-hidden bg-gray-100 flex items-center justify-center p-0 md:p-4">
          <div
            className="h-full bg-white shadow-lg md:shadow-2xl overflow-auto md:rounded-lg"
            style={{
              width: viewports[viewport].width,
              maxWidth: '100%'
            }}
          >
            {React.createElement(CurrentComponent as any, {
              onNavigate: handleNavigate,
              onGoBack: handleGoBack,
              canGoBack: history.length > 1
            })}
          </div>
        </div>
      </div>
    </div>
  );
}