import React from 'react';
import { useFormContext } from 'react-hook-form';
import { formatCurrencyAR } from '../utils/formatCurrencyAR';

const Totals = () => {
  const { register, watch } = useFormContext();

  const lineItems = watch('lineItems') || [];
  const discountPercent = watch('discount', 0) || 0;
  const ivaPercent = watch('iva', 21) || 0;

  const subTotal = lineItems.reduce((acc, item) => {
    const price = item.price || 0;
    const units = item.units || 0;
    return acc + price * units;
  }, 0);

  const discountAmount = (subTotal * discountPercent) / 100;
  const subTotalWithDiscount = subTotal - discountAmount;
  const ivaAmount = (subTotalWithDiscount * ivaPercent) / 100;
  const total = subTotalWithDiscount + ivaAmount;

  return (
    <div className="flex justify-end border-t-2 border-gray-300">
      <div className="w-full md:w-5/12">
        <div className="space-y-3 p-4">
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-[#102A43]">Sub-Total:</span>
            <span className="font-medium text-gray-600 tabular-nums text-right break-all max-w-[55%]">{formatCurrencyAR(subTotal)}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <label htmlFor="discount" className="font-bold text-[#102A43]">Descuento (%):</label>
            <input
              id="discount"
              type="number"
              {...register('discount', { valueAsNumber: true })}
              className="w-24 border border-gray-300 rounded-sm px-2 py-1 text-right text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]"
            />
          </div>
          <div className="flex justify-between items-center text-sm">
            <label htmlFor="iva" className="font-bold text-[#102A43]">IVA (%):</label>
            <input
              id="iva"
              type="number"
              {...register('iva', { valueAsNumber: true })}
              defaultValue={21}
              className="w-24 border border-gray-300 rounded-sm px-2 py-1 text-right text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]"
            />
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-100 p-4 rounded-lg">
            <div className="flex flex-col gap-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-[#102A43]/60 uppercase">Total</span>
                <span className="text-sm font-black text-[#102A43] uppercase leading-none">Presupuestado:</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-[#102A43] tabular-nums break-words leading-tight">
                  {formatCurrencyAR(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Totals;
