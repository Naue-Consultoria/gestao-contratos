import { NavigationError } from '@angular/router';

// Com as telas carregadas sob demanda, quem estiver com o sistema aberto
// durante um deploy pode tentar abrir uma tela cujo arquivo antigo já não
// existe na Vercel. Nesse caso recarregamos a página na URL de destino,
// o que baixa a versão nova. A trava evita loop se o erro persistir.
const RELOAD_KEY = 'chunk-reload-at';
const MIN_INTERVAL_MS = 10_000;

export function isChunkLoadError(error: unknown): boolean {
  const message = String((error as any)?.message ?? error ?? '');
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|ChunkLoadError|Expected a JavaScript-or-Wasm module script/i.test(message);
}

export function handleNavigationError(
  event: NavigationError,
  storage: Pick<Storage, 'getItem' | 'setItem'> = sessionStorage,
  reload: (url: string) => void = (url) => window.location.assign(url),
  now: () => number = Date.now
): void {
  if (!isChunkLoadError(event.error)) return;
  const last = Number(storage.getItem(RELOAD_KEY) || 0);
  if (now() - last < MIN_INTERVAL_MS) return;
  storage.setItem(RELOAD_KEY, String(now()));
  reload(event.url);
}
