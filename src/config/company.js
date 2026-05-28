// You can replace this with your own logo
import logo from '../assets/react.svg';

const env = import.meta.env;

export const company = {
  name: env.VITE_COMPANY_NAME || 'Empresa',
  address: env.VITE_COMPANY_ADDRESS || '',
  cuit: env.VITE_COMPANY_CUIT || '',
  phone: env.VITE_COMPANY_PHONE || '',
  email: env.VITE_COMPANY_EMAIL || '',
  logo: logo,
  services: env.VITE_COMPANY_SERVICES || '',
  branding: {
    membreteUrl: env.VITE_BRANDING_MEMBRETE_URL || '',
    signatureUrl: env.VITE_BRANDING_SIGNATURE_URL || '',
    signatureName: env.VITE_BRANDING_SIGNATURE_NAME || '',
  },
};
