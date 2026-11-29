import { currentHost } from './host';
import { readStored, writeStored } from './storage';

// #79 y #28: el modo prueba de usabilidad muestra un cronómetro al registrar, para medir la meta de
// EC-01 (15 s) con personas reales. Es solo para el equipo: existe en staging y en desarrollo, nunca en
// producción, y se quita al cerrar la #28.
const KEY = 'valora:modo-prueba';

// La vista previa de la rama dev en Vercel; vercel.json reenvía allí /v1 a la API de staging.
export const STAGING_HOST = 'sistema-valora-f-git-dev-martha1987mmm-7761s-projects.vercel.app';

export const usabilityAvailable = () =>
  ['localhost', '127.0.0.1', STAGING_HOST].includes(currentHost());

// En producción queda apagado aunque el teléfono lo tuviera encendido de antes.
export const isUsabilityMode = () => usabilityAvailable() && readStored(KEY) === '1';

export function setUsabilityMode(on: boolean) {
  writeStored(KEY, on ? '1' : null);
}
