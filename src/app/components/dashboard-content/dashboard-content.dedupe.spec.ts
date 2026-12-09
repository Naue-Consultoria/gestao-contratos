import { of } from 'rxjs';
import { DashboardContentComponent as DashboardContent } from './dashboard-content';

// Testa só o compartilhamento das requisições do dashboard, sem montar o
// componente inteiro (que depende de vários serviços e do Chart.js).
describe('DashboardContent - requisições compartilhadas', () => {
  function makeComponent() {
    const contractService = { getContracts: jasmine.createSpy('getContracts').and.returnValue(of({ contracts: [] })) };
    const vagaService = { getAll: jasmine.createSpy('getAll').and.returnValue(of({ data: [], count: 0 })) };
    const comp: any = Object.create(DashboardContent.prototype);
    comp.contractService = contractService;
    comp.vagaService = vagaService;
    return { comp, contractService, vagaService };
  }

  it('gráfico, estatísticas e atividades fazem um único GET de contratos', async () => {
    const { comp, contractService } = makeComponent();
    await Promise.all([comp.fetchContracts(), comp.fetchContracts(), comp.fetchContracts()]);
    expect(contractService.getContracts).toHaveBeenCalledTimes(1);
  });

  it('um único GET de vagas para o Consultor R&S', async () => {
    const { comp, vagaService } = makeComponent();
    await Promise.all([comp.fetchVagas(), comp.fetchVagas(), comp.fetchVagas()]);
    expect(vagaService.getAll).toHaveBeenCalledTimes(1);
  });

  it('novo carregamento do dashboard busca dados atualizados', async () => {
    const { comp, contractService } = makeComponent();
    comp.authService = { isAdmin: () => false, isAdminGerencial: () => false, isConsultorRS: () => false };
    spyOn(comp, 'loadUserSpecificData').and.callFake(() => comp.fetchContracts());
    spyOn(comp, 'loadChartData').and.callFake(() => comp.fetchContracts());
    spyOn(comp, 'loadRecentActivities').and.callFake(() => comp.fetchContracts());

    await comp.loadDashboardData();
    await comp.loadDashboardData();

    expect(contractService.getContracts).toHaveBeenCalledTimes(2);
  });
});
