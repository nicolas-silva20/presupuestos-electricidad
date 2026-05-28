import React from 'react';
import { company } from '../config/company';

const Header = () => {
  const membreteUrl = company?.branding?.membreteUrl;

  return (
    <div className="w-full bg-white mb-0 flex items-center justify-center border-b border-gray-200 px-2 py-2 sm:py-0 sm:h-[120px]">
      {membreteUrl ? (
        <img
          src={membreteUrl}
          alt="Membrete"
          className="max-h-[120px] w-auto max-w-full object-contain"
          style={{ display: 'block' }}
        />
      ) : (
        <div className="w-full text-center">
          <div className="text-lg sm:text-xl font-black text-[#102A43] leading-tight">
            {company.name || 'Presupuesto'}
          </div>
          {company.services ? (
            <div className="text-xs sm:text-sm text-gray-600 font-semibold mt-1">
              {company.services}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default Header;
