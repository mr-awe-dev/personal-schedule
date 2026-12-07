import { getWebInstrumentations, initializeFaro } from '@grafana/faro-react';
import pkg from '../package.json';

const url = import.meta.env.VITE_FARO_URL;
const apiKey = import.meta.env.VITE_FARO_API_KEY;

export const faroEnabled = Boolean(import.meta.env.PROD && url);

if (faroEnabled) {
  initializeFaro({
    url,
    ...(apiKey ? { apiKey } : {}),
    app: {
      name: import.meta.env.VITE_FARO_APP_NAME || 'personal-schedule',
      version: pkg.version,
      environment: 'production',
    },
    instrumentations: getWebInstrumentations(),
  });
}
