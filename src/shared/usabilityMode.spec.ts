import { afterEach, describe, expect, it, vi } from 'vitest';
import vercel from '../../vercel.json';
import { currentHost } from './host';
import { isUsabilityMode, STAGING_HOST, usabilityAvailable } from './usabilityMode';

vi.mock('./host', () => ({ currentHost: vi.fn(() => 'localhost') }));

const at = (host: string) => vi.mocked(currentHost).mockReturnValue(host);

// #28 (EC-01): el modo prueba de usabilidad es solo del equipo; en producción no existe.
describe('modo prueba de usabilidad según la dirección', () => {
  afterEach(() => {
    at('localhost');
    localStorage.clear();
  });

  it.each(['localhost', '127.0.0.1', STAGING_HOST])('está disponible en %s', (host) => {
    at(host);

    expect(usabilityAvailable()).toBe(true);
  });

  it.each([
    'www.valoora.app',
    'valoora.app',
    'sistema-valora-f.vercel.app',
    'otra-rama.vercel.app',
  ])('no está disponible en %s', (host) => {
    at(host);

    expect(usabilityAvailable()).toBe(false);
  });

  it('en producción sigue apagado aunque el teléfono lo tuviera encendido', () => {
    localStorage.setItem('valora:modo-prueba', '1');
    at('www.valoora.app');

    expect(isUsabilityMode()).toBe(false);
  });

  // La vista previa de staging no puede escribir en producción.
  it('la dirección de staging reenvía /v1 a la API de staging, antes que la regla general', () => {
    const api = vercel.rewrites.filter((rule) => rule.source === '/v1/:path*');

    expect(api[0]).toMatchObject({
      has: [{ type: 'host', value: STAGING_HOST }],
      destination: 'https://valora-api-staging-9vz6.onrender.com/v1/:path*',
    });
    expect(api[1]?.destination).toBe('https://valora-api-faau.onrender.com/v1/:path*');
  });
});
