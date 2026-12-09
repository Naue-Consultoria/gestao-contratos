import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { retryInterceptor } from './retry.interceptor';

describe('retryInterceptor', () => {
  let http: HttpClient;
  let ctrl: HttpTestingController;

  beforeEach(() => {
    (window as any).resetCircuitBreaker?.();
    spyOn(console, 'warn');
    spyOn(console, 'error');
    spyOn(console, 'info');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([retryInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    ctrl = TestBed.inject(HttpTestingController);
  });

  afterEach(() => ctrl.verify());

  it('repete GET após 503 com espera curta (1s)', fakeAsync(() => {
    let result: any;
    http.get('/api/x').subscribe(r => (result = r));

    ctrl.expectOne('/api/x').flush(null, { status: 503, statusText: 'x' });
    tick(999);
    ctrl.expectNone('/api/x');
    tick(1);
    ctrl.expectOne('/api/x').flush({ ok: true });

    expect(result).toEqual({ ok: true });
  }));

  it('não repete POST (evita criar registro duplicado)', fakeAsync(() => {
    let error: any;
    http.post('/api/x', {}).subscribe({ error: e => (error = e) });

    ctrl.expectOne('/api/x').flush(null, { status: 503, statusText: 'x' });
    tick(10000);
    ctrl.expectNone('/api/x');

    expect(error.status).toBe(503);
  }));

  it('429 espera 2s (antes 5s + 15s)', fakeAsync(() => {
    let result: any;
    http.get('/api/x').subscribe(r => (result = r));

    ctrl.expectOne('/api/x').flush(null, { status: 429, statusText: 'x' });
    tick(1999);
    ctrl.expectNone('/api/x');
    tick(1);
    ctrl.expectOne('/api/x').flush({ ok: true });

    expect(result).toEqual({ ok: true });
  }));

  it('resposta OK zera o contador do circuit breaker', fakeAsync(() => {
    // 4 falhas 429 (limite é 5) intercaladas com sucessos não devem abrir o circuito
    for (let i = 0; i < 4; i++) {
      http.get('/api/x').subscribe();
      ctrl.expectOne('/api/x').flush(null, { status: 429, statusText: 'x' });
      tick(2000);
      ctrl.expectOne('/api/x').flush({ ok: true });
    }
    for (let i = 0; i < 4; i++) {
      http.get('/api/y').subscribe({ error: () => {} });
      ctrl.expectOne('/api/y').flush(null, { status: 429, statusText: 'x' });
      tick(2000);
      ctrl.expectOne('/api/y').flush({ ok: true });
    }

    expect((window as any).getCircuitBreakerStatus().isOpen).toBeFalse();
  }));
});
