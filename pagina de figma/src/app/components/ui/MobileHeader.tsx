import { ArrowLeft, Menu, Leaf } from 'lucide-react';

interface MobileHeaderProps {
  onBack?: () => void;
  onMenuToggle?: () => void;
  showBackButton?: boolean;
  title?: string;
}

export function MobileHeader({ onBack, onMenuToggle, showBackButton = true, title }: MobileHeaderProps) {
  return (
    <div className="md:hidden sticky top-0 z-50 bg-gradient-to-r from-green-700 to-green-600 text-white shadow-lg">
      <div className="flex items-center justify-between px-4 py-3 min-h-[56px]">
        {/* Botón Volver - 16px safe zone */}
        <div className="w-10 flex items-center justify-start">
          {showBackButton && onBack && (
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Volver"
            >
              <ArrowLeft className="size-5" />
            </button>
          )}
        </div>

        {/* Logo centrado */}
        <div className="flex-1 flex items-center justify-center px-2">
          <div className="flex items-center gap-2">
            <Leaf className="size-5 flex-shrink-0" />
            <span className="font-bold text-sm truncate">{title || 'SIMAPA'}</span>
          </div>
        </div>

        {/* Menú hamburguesa - 16px safe zone */}
        <div className="w-10 flex items-center justify-end">
          {onMenuToggle && (
            <button
              onClick={onMenuToggle}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Menú"
            >
              <Menu className="size-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
