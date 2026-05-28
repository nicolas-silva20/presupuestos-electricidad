
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import ItemSelectionModal from './ItemSelectionModal';
import { formatCurrencyAR } from '../utils/formatCurrencyAR';

const LineItem = ({ index, remove, variant = 'table' }) => {
  const { register, setValue, watch } = useFormContext();
  const [modalOpen, setModalOpen] = useState(false);
  const description = watch(`lineItems[${index}].description`);
  const unitPrice = watch(`lineItems[${index}].price`, 0) || 0;
  const units = watch(`lineItems[${index}].units`, 1) || 1;
  const total = unitPrice * units;

  const handleSelectItem = (idx, item) => {
    setValue(`lineItems[${index}].description`, item.label);
    setValue(`lineItems[${index}].price`, item.price);
    const currentUnits = watch(`lineItems[${index}].units`);
    if (!currentUnits || currentUnits === 0) {
      setValue(`lineItems[${index}].units`, 1);
    }
  };

  const DescriptionField = (
    <>
      <div className="relative">
        <button
          type="button"
          className="w-full px-3 py-1.5 mb-2 border border-gray-300 rounded-sm bg-white hover:bg-gray-50 text-left text-sm font-medium text-gray-900 pr-10 focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]"
          onClick={() => setModalOpen(true)}
        >
          {description ? description : 'Seleccionar item'}
        </button>
        {description && (
          <button
            type="button"
            className="absolute top-2 right-2 text-gray-400 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 rounded"
            title="Vaciar selección"
            onClick={() => {
              setValue(`lineItems[${index}].description`, '');
              setValue(`lineItems[${index}].price`, 0);
            }}
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        )}
      </div>
      <ItemSelectionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelectItem={handleSelectItem}
        lineIndex={index}
      />
      <textarea
        {...register(`lineItems[${index}].customDescription`)}
        placeholder="O escribir descripción personalizada"
        className="w-full border border-gray-300 rounded-sm px-3 py-1.5 text-sm h-16 bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]"
        rows="2"
      ></textarea>
    </>
  );

  const UnitsField = (
    <input
      type="number"
      {...register(`lineItems[${index}].units`, { valueAsNumber: true, min: 1 })}
      defaultValue={1}
      className="w-full border border-gray-300 rounded-sm px-2 py-1.5 text-center text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]"
    />
  );

  const PriceField = (
    <input
      type="number"
      step="0.01"
      {...register(`lineItems[${index}].price`, { valueAsNumber: true })}
      className="w-full border border-gray-300 rounded-sm px-2 py-1.5 text-right text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]"
      placeholder="0.00"
    />
  );

  const TotalField = (
    <div className="w-full border border-gray-300 rounded-sm px-3 py-1.5 text-right text-sm font-semibold bg-white tabular-nums break-words leading-tight">
      {formatCurrencyAR(total)}
    </div>
  );

  const RemoveButton = (
    <button
      type="button"
      onClick={() => remove(index)}
      className="bg-[#ff3d3d] text-white text-[10px] font-bold px-3 py-1.5 rounded-sm hover:brightness-110 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
    >
      Eliminar
    </button>
  );

  if (variant === 'card') {
    return (
      <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
        <div className="p-3 border-b border-gray-200 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="block text-[11px] font-black uppercase tracking-widest text-gray-600 mb-2">
              Descripción
            </span>
            {DescriptionField}
          </div>
          <div className="shrink-0 pt-6">
            <button
              type="button"
              onClick={() => remove(index)}
              className="bg-[#ff3d3d] text-white text-xs font-bold px-3 py-2 rounded-md hover:brightness-110 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Eliminar
            </button>
          </div>
        </div>

        <div className="p-3 grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <span className="block text-[11px] font-black uppercase tracking-widest text-gray-600">
              Unidades
            </span>
            {UnitsField}
          </div>
          <div className="space-y-1">
            <span className="block text-[11px] font-black uppercase tracking-widest text-gray-600">
              Precio
            </span>
            {PriceField}
          </div>
          <div className="col-span-2 space-y-1">
            <span className="block text-[11px] font-black uppercase tracking-widest text-gray-600">
              Total
            </span>
            {TotalField}
          </div>
        </div>
      </div>
    );
  }

  return (
    <tr className="even:bg-gray-50">
      <td className="p-2 border-b border-gray-300 align-top">
        {DescriptionField}
      </td>
      <td className="p-2 border-b border-gray-300 align-top">
        {UnitsField}
      </td>
      <td className="p-2 border-b border-gray-300 align-top">
        {PriceField}
      </td>
      <td className="p-2 border-b border-gray-300 align-top text-right">
        {TotalField}
      </td>
      <td className="p-2 border-b border-gray-300 align-top">
        {RemoveButton}
      </td>
    </tr>
  );
};

export default LineItem;
