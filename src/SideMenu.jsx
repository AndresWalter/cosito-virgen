import React from 'react';
import { X } from 'lucide-react';

const SideMenu = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay oscuro */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 z-40 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Menú lateral */}
      <div 
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-br from-purple-900/95 via-indigo-900/95 to-purple-800/95 backdrop-blur-xl shadow-2xl transform transition-transform duration-300 z-50 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header del menú */}
        <div className="p-6 border-b border-white/10">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white tracking-wide">Leyenda de Colores</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Contenido del menú */}
        <div className="p-6">
          {/* Descripción */}
          <p className="text-white/80 text-sm mb-6 leading-relaxed">
            El color de la Virgen cambia según la humedad del clima en la ubicación seleccionada:
          </p>

          {/* Leyenda de colores */}
          <div className="space-y-4">
            {/* Azul - Seco */}
            <div className="bg-black/30 rounded-xl p-4 border border-white/10 hover:border-blue-400/50 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="w-8 h-8 rounded-full shadow-lg border-2 border-white/20"
                  style={{ backgroundColor: 'rgb(0, 102, 255)' }}
                />
                <h3 className="font-bold text-white text-lg">Azul</h3>
              </div>
              <p className="text-white/70 text-sm ml-11">
                Humedad <strong>≤ 45%</strong> - Buen tiempo / Clima seco
              </p>
            </div>

            {/* Violeta - Variable */}
            <div className="bg-black/30 rounded-xl p-4 border border-white/10 hover:border-purple-400/50 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="w-8 h-8 rounded-full shadow-lg border-2 border-white/20"
                  style={{ backgroundColor: 'rgb(153, 51, 255)' }}
                />
                <h3 className="font-bold text-white text-lg">Violeta</h3>
              </div>
              <p className="text-white/70 text-sm ml-11">
                Humedad <strong>45% - 80%</strong> - Clima variable
              </p>
            </div>

            {/* Rosa - Lluvia */}
            <div className="bg-black/30 rounded-xl p-4 border border-white/10 hover:border-pink-400/50 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="w-8 h-8 rounded-full shadow-lg border-2 border-white/20"
                  style={{ backgroundColor: 'rgb(255, 51, 128)' }}
                />
                <h3 className="font-bold text-white text-lg">Rosa</h3>
              </div>
              <p className="text-white/70 text-sm ml-11">
                Humedad <strong>≥ 80%</strong> - Lluvia / Muy húmedo
              </p>
            </div>
          </div>

          {/* Nota adicional */}
          <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-white/60 text-xs leading-relaxed">
              💡 <strong>Tip:</strong> Los colores del modelo 3D cambian dinámicamente según el clima en tiempo real de la ubicación que busques.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
