import React, { useState, useMemo } from 'react';
import itemsData from '../data/items.json';
import { formatCurrencyAR } from '../utils/formatCurrencyAR';

const ItemSelectionModal = ({ isOpen, onClose, onSelectItem, lineIndex }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getCategoryIcon = (categoryName) => {
    const normalized = String(categoryName || '').toLowerCase();
    if (normalized.includes('general')) return 'star';
    if (normalized.includes('cable')) return 'electric_bolt';
    if (normalized.includes('tablero') || normalized.includes('proteccion')) return 'settings_input_component';
    if (normalized.includes('ilumin')) return 'lightbulb';
    if (normalized.includes('amur') || normalized.includes('mampost')) return 'construction';
    if (normalized.includes('canal') || normalized.includes('cañ') || normalized.includes('cane') || normalized.includes('losa')) return 'architecture';
    return 'category';
  };

  const filteredItems = useMemo(() => {
    if (!searchTerm) {
      return itemsData;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    return itemsData
      .map(category => {
        const filtered = category.items.filter(item =>
          item.label.toLowerCase().includes(lowercasedFilter)
        );
        let filteredSubitems = [];
        if (category.subitems) {
          filteredSubitems = category.subitems.filter(subitem =>
            subitem.label.toLowerCase().includes(lowercasedFilter)
          );
        }
        if (filtered.length > 0 || filteredSubitems.length > 0) {
          return { ...category, items: filtered, subitems: filteredSubitems };
        }
        return null;
      })
      .filter(Boolean);
  }, [searchTerm]);

  if (!isOpen) {
    return null;
  }

  const handleSelect = (item) => {
    onSelectItem(lineIndex, item);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#102A43]/40 backdrop-blur-sm" />
      <div className="relative bg-white w-full max-w-6xl h-[90vh] rounded-xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-300">
        <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-300 sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-[#102A43]">Seleccionar ítem</h2>
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#102A43]"
            onClick={onClose}
            type="button"
            aria-label="Cerrar"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div className="px-6 py-6 bg-gray-50 border-b border-gray-300">
          <div className="relative max-w-2xl mx-auto">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">search</span>
            <input
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#102A43] focus:border-transparent text-sm placeholder:text-gray-400 transition-all"
              placeholder="Buscar por descripción o categoría..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <main className="flex-1 overflow-y-auto p-6 hide-scrollbar">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((category) => (
                <section key={category.category} className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b-2 border-[#102A43]">
                    <span className="material-symbols-outlined text-[#102A43] text-lg">{getCategoryIcon(category.category)}</span>
                    <h3 className="text-[12px] tracking-[0.14em] font-extrabold text-[#102A43] uppercase">
                      {category.category}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li key={item.label}>
                        <button
                          onClick={() => handleSelect(item)}
                          className="w-full flex items-center justify-between gap-3 p-3 bg-white border border-gray-300 rounded-lg hover:border-[#102A43] hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#102A43]"
                          type="button"
                        >
                          <span className="text-sm text-gray-900 text-left leading-snug">{item.label}</span>
                          <span className="shrink-0 max-w-[140px] rounded bg-blue-100 px-2 py-1 text-sm font-semibold text-[#324861] tabular-nums text-right break-all">
                            {formatCurrencyAR(item.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {category.subitems && category.subitems.length > 0 && (
                    <>
                      <h4 className="text-[12px] font-semibold text-gray-700 mt-5 mb-2">Subcategorías</h4>
                      <ul className="space-y-2">
                        {category.subitems.map((subitem) => (
                          <li key={subitem.label}>
                            <button
                              onClick={() => handleSelect(subitem)}
                              className="w-full flex items-center justify-between gap-3 p-3 bg-white border border-gray-300 rounded-lg hover:border-[#102A43] hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#102A43]"
                              type="button"
                            >
                              <span className="text-sm text-gray-900 text-left leading-snug">{subitem.label}</span>
                              <span className="shrink-0 max-w-[140px] rounded bg-blue-100 px-2 py-1 text-sm font-semibold text-[#324861] tabular-nums text-right break-all">
                                {formatCurrencyAR(subitem.price)}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500 text-base">No se encontraron ítems con ese nombre.</p>
            </div>
          )}
        </main>

        <footer className="p-4 bg-white border-t border-gray-300 flex justify-between items-center">
          <p className="text-sm text-[#4a607a]">
            Mostrando <span className="font-bold text-gray-900">{filteredItems.reduce((acc, c) => acc + (c.items?.length || 0) + (c.subitems?.length || 0), 0)}</span> servicios disponibles
          </p>
          <div />
        </footer>
      </div>
    </div>
  );
};

export default ItemSelectionModal;
