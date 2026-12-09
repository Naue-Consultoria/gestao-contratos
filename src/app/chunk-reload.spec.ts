import { NavigationError } from '@angular/router';
import { handleNavigationError, isChunkLoadError } from './chunk-reload';

describe('chunk-reload', () => {
  const memStorage = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  };
  const navErr = (msg: string) => new NavigationError(1, '/home/contratos', new Error(msg));

  it('reconhece erro de carregamento de tela', () => {
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module: https://x/chunk-ABC.js'))).toBeTrue();
    expect(isChunkLoadError(new Error('Http failure response'))).toBeFalse();
  });

  it('recarrega na URL de destino', () => {
    const reload = jasmine.createSpy('reload');
    handleNavigationError(navErr('Failed to fetch dynamically imported module'), memStorage(), reload, () => 100_000);
    expect(reload).toHaveBeenCalledOnceWith('/home/contratos');
  });

  it('ignora outros erros de navegação', () => {
    const reload = jasmine.createSpy('reload');
    handleNavigationError(navErr('Cannot match any routes'), memStorage(), reload, () => 100_000);
    expect(reload).not.toHaveBeenCalled();
  });

  it('não entra em loop: no máximo 1 recarga a cada 10s', () => {
    const reload = jasmine.createSpy('reload');
    const storage = memStorage();
    handleNavigationError(navErr('Failed to fetch dynamically imported module'), storage, reload, () => 100_000);
    handleNavigationError(navErr('Failed to fetch dynamically imported module'), storage, reload, () => 105_000);
    expect(reload).toHaveBeenCalledTimes(1);
    handleNavigationError(navErr('Failed to fetch dynamically imported module'), storage, reload, () => 111_000);
    expect(reload).toHaveBeenCalledTimes(2);
  });
});
