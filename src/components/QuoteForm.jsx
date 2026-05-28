import React from 'react';
import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import { PDFDownloadLink, pdf } from '@react-pdf/renderer';
import Header from './Header';
import LineItem from './LineItem';
import Totals from './Totals';
import PDFDocument from './PDFDocument';
import { company } from '../config/company';

const QuoteForm = () => {
  const methods = useForm({
    defaultValues: {
      client: { name: '', address: '', cuit: '', phone: '', email: '' },
      date: new Date().toISOString().slice(0, 10),
      validity: '15 días',
      lineItems: [
        { description: '', customDescription: '', units: 0, price: 0 },
        { description: '', customDescription: '', units: 0, price: 0 },
        { description: '', customDescription: '', units: 0, price: 0 },
      ],
      discount: 0,
      iva: 21,
    },
  });
  const { control, handleSubmit, watch } = methods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'lineItems',
  });

  const watchAllFields = watch();

  const handleWhatsAppShare = async () => {
    const blob = await pdf(<PDFDocument data={watchAllFields} />).toBlob();
    const pdfUrl = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `presupuesto-${watchAllFields.client.name || 'cliente'}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const message = encodeURIComponent('Te adjunto el presupuesto generado.');
    const whatsappUrl = `https://wa.me/${company.phone}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(data => console.log(data))} className="w-full min-h-screen mx-auto bg-white shadow-lg font-sans text-gray-900">
        <div className="border border-gray-300 max-w-4xl mx-auto rounded-xl overflow-hidden bg-white">
          <Header />

          {/* Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t-2 border-gray-300">
            {/* Company Info */}
            <div className="p-4 border-b-2 md:border-b-0 md:border-r-2 border-gray-300">
              <h3 className="font-bold text-lg mb-2 text-gray-900">{company.name}</h3>
              {company.address ? <p className="text-gray-700">{company.address}</p> : null}
              {company.cuit ? <p className="text-gray-700">CUIT-NIF: {company.cuit}</p> : null}
              {company.phone ? <p className="text-gray-700">Teléfono: {company.phone}</p> : null}
              {company.email ? <p className="text-gray-700">E-mail: {company.email}</p> : null}
            </div>
            {/* Client Info */}
            <div className="p-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 items-start sm:items-center mb-3 sm:mb-2">
                <label className="font-semibold sm:col-span-1 text-[#102A43]">Nombre:</label>
                <input {...methods.register('client.name')} className="w-full sm:col-span-2 border border-gray-300 rounded-sm px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 items-start sm:items-center mb-3 sm:mb-2">
                <label className="font-semibold sm:col-span-1 text-[#102A43]">Dirección:</label>
                <input {...methods.register('client.address')} className="w-full sm:col-span-2 border border-gray-300 rounded-sm px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 items-start sm:items-center mb-3 sm:mb-2">
                <label className="font-semibold sm:col-span-1 text-[#102A43]">CUIT-NIF:</label>
                <input {...methods.register('client.cuit')} className="w-full sm:col-span-2 border border-gray-300 rounded-sm px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 items-start sm:items-center mb-3 sm:mb-2">
                <label className="font-semibold sm:col-span-1 text-[#102A43]">Teléfono:</label>
                <input {...methods.register('client.phone')} className="w-full sm:col-span-2 border border-gray-300 rounded-sm px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 items-start sm:items-center">
                <label className="font-semibold sm:col-span-1 text-[#102A43]">E-mail:</label>
                <input {...methods.register('client.email')} className="w-full sm:col-span-2 border border-gray-300 rounded-sm px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a]" />
              </div>
            </div>
          </div>

          {/* Date Section */}
          <div className="grid grid-cols-2 sm:grid-cols-12 bg-[#f89d1c]/10 text-black border-t-2 border-gray-300 rounded-lg mx-2 sm:mx-4 mt-4 overflow-hidden border border-[#f89d1c]/30">
            <div className="col-span-1 sm:col-span-3 p-2 font-bold border-r border-[#f89d1c]/30 bg-[#f89d1c] text-white flex items-center text-xs sm:text-sm leading-tight">Fecha presupuesto</div>
            <div className="col-span-1 sm:col-span-3 p-1 border-r border-[#f89d1c]/30 bg-white flex items-center">
              <input
                type="date"
                {...methods.register('date')}
                className="w-full border-none p-0 focus:ring-0 text-sm font-medium bg-transparent"
                lang="es-AR"
                pattern="\\d{4}-\\d{2}-\\d{2}"
              />
            </div>
            <div className="col-span-1 sm:col-span-3 p-2 font-bold border-r border-[#f89d1c]/30 bg-[#f89d1c] text-white flex items-center text-xs sm:text-sm leading-tight">Validez:</div>
            <div className="col-span-1 sm:col-span-3 p-1 flex items-center h-full bg-white">
              <span className="w-full p-1 bg-transparent text-sm font-medium">30 días</span>
            </div>
          </div>

          {/* Items Table */}
          <div className="sm:hidden mt-6 px-4 space-y-4">
            {fields.map((item, index) => (
              <LineItem key={item.id} index={index} remove={remove} variant="card" />
            ))}
          </div>

          <div className="hidden sm:block overflow-x-auto mt-6">
            <table className="w-full table-fixed border-t border-gray-200 text-sm md:text-base">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left w-5/12 bg-gray-100 text-[11px] font-black uppercase tracking-widest border-b border-gray-200">Descripción</th>
                  <th className="px-4 py-3 text-center w-1/12 bg-gray-100 text-[11px] font-black uppercase tracking-widest border-b border-gray-200">Unidades</th>
                  <th className="px-4 py-3 text-right w-2/12 bg-gray-100 text-[11px] font-black uppercase tracking-widest border-b border-gray-200">Precio</th>
                  <th className="px-4 py-3 text-right w-3/12 bg-gray-100 text-[11px] font-black uppercase tracking-widest border-b border-gray-200">Total</th>
                  <th className="px-4 py-3 w-1/12 bg-gray-100 border-b border-gray-200"></th>
                </tr>
              </thead>
              <tbody>
                {fields.map((item, index) => (
                  <LineItem key={item.id} index={index} remove={remove} variant="table" />
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4">
            <button
              type="button"
              onClick={() => append({ description: '', customDescription: '', units: 1, price: 0 })}
              className="flex items-center gap-2 bg-[#1a73e8] hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-md shadow-sm transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#1a73e8]"
            >
              <span className="material-symbols-outlined text-lg">add</span>
              AGREGAR ÍTEM
            </button>
          </div>


          {/* Observaciones adicionales */}
          <div className="p-4">
            <label className="block text-sm font-black text-[#102A43] uppercase mb-2 tracking-wide">Observación adicional:</label>
            <textarea
              {...methods.register('extraObservation')}
              className="w-full p-2 border border-gray-300 rounded-md px-4 py-3 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00152a] focus:border-[#00152a] resize-none"
              rows={2}
              placeholder="Agregar una observación si es necesario..."
            />
          </div>

          <Totals />

          {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-end p-4 gap-3 sm:gap-4">
            <button
                type="button"
                onClick={handleWhatsAppShare}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#00c853] hover:brightness-95 text-white font-bold py-3 px-8 rounded-md shadow-md transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#00c853]"
            >
              <span className="material-symbols-outlined">send</span>
                Enviar por WhatsApp
            </button>
            <PDFDownloadLink
                document={<PDFDocument data={watchAllFields} />}
                fileName={`presupuesto-${watchAllFields.client.name || 'cliente'}.pdf`}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-md shadow-md transition-all active:scale-95 text-center focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              <span className="material-symbols-outlined">picture_as_pdf</span>
              {({ loading }) => loading ? 'Generando...' : 'Descargar PDF'}
            </PDFDownloadLink>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-4 sm:p-8 mt-10 sm:mt-16 border-t-2 border-gray-300">
            <div className="text-center">
              <div className="border-b-2 border-gray-400 w-full"></div>
              <p className="mt-2">Firma de quien confecciona el presupuesto</p>
            </div>
            <div className="text-center">
              <div className="border-b-2 border-gray-400 w-full"></div>
              <p className="mt-2">Firma de aceptación del cliente</p>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default QuoteForm;
