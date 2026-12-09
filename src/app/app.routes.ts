import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';
import { MustChangePasswordGuard } from './guards/must-change-password-guard';
import { AdminGuard } from './guards/admin-guard';
import { AdminOnlyGuard } from './guards/admin-only-guard';
import { AdminGerencialGuard } from './guards/admin-gerencial-guard';
import { UserGuard } from './guards/user-guard';
import { rsGuard } from './guards/rs-guard';

// Cada tela é carregada sob demanda (loadComponent), em vez de todas irem
// no bundle inicial. O login e as páginas públicas não baixam mais o
// código de PDF, Excel, gráficos e editores das telas internas.
export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login),
  },

  // Rotas de recuperação de senha - públicas
  {
    path: 'forgot-password',
    loadComponent: () => import('./components/forgot-password/forgot-password').then(m => m.ForgotPasswordComponent),
    title: 'Esqueci minha senha - NAUE Consultoria',
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./components/reset-password/reset-password').then(m => m.ResetPasswordComponent),
    title: 'Nova senha - NAUE Consultoria',
  },


  // Rota pública para visualização de propostas
  {
    path: 'public/proposal/:token',
    loadComponent: () => import('./pages/public-proposal-view/public-proposal-view.component').then(m => m.PublicProposalViewComponent),
    title: 'Proposta Comercial - NAUE Consultoria',
  },

  // Rota pública para visualização de propostas de Recrutamento & Seleção
  {
    path: 'public/recruitment-proposal/:token',
    loadComponent: () => import('./pages/public-recruitment-proposal-view/public-recruitment-proposal-view').then(m => m.PublicRecruitmentProposalView),
    title: 'Proposta de Recrutamento & Seleção - NAUE Consultoria',
  },

  // Rota pública para visualização de encontros de mentoria
  {
    path: 'mentoria/:token',
    loadComponent: () => import('./pages/public-mentoria-view/public-mentoria-view').then(m => m.PublicMentoriaViewComponent),
    title: 'Encontro de Mentoria - NAUE Consultoria',
  },

  // Rota pública para visualização de planejamento estratégico (Matriz Consciente)
  {
    path: 'planejamento-estrategico/:token',
    loadComponent: () => import('./pages/public-planejamento-view/public-planejamento-view').then(m => m.PublicPlanejamentoViewComponent),
    title: 'Matriz de Evolução Consciente - NAUE Consultoria',
  },

  // Rota pública para visualização de departamento específico (Matriz Consciente)
  {
    path: 'matriz-consciente/:token',
    loadComponent: () => import('./pages/public-departamento-view/public-departamento-view').then(m => m.PublicDepartamentoViewComponent),
    title: 'Matriz de Evolução Consciente - NAUE Consultoria',
  },

  // Rota pública para visualização de Matriz SWOT
  {
    path: 'matriz-swot/:token',
    loadComponent: () => import('./pages/public-matriz-swot/public-matriz-swot').then(m => m.PublicMatrizSwotComponent),
    title: 'SWOT - NAUE Consultoria',
  },

  // Rota pública para visualização de OKRs por departamento
  {
    path: 'okr/:token',
    loadComponent: () => import('./pages/public-okr-view/public-okr-view').then(m => m.PublicOkrViewComponent),
    title: 'Metas e Projetos - NAUE Consultoria',
  },

  // Rota pública para visualização de Árvore de Problemas
  {
    path: 'arvores-problemas/:token',
    loadComponent: () => import('./pages/public-arvores-view/public-arvores-view').then(m => m.PublicArvoresViewComponent),
    title: 'Matriz GUT - NAUE Consultoria',
  },

  // Rota pública para visualização de Matriz SWOT Consolidada
  {
    path: 'swot-consolidado/:token',
    loadComponent: () => import('./pages/public-swot-consolidado/public-swot-consolidado').then(m => m.PublicSwotConsolidadoComponent),
    title: 'SWOT Consolidada - NAUE Consultoria',
  },

  // Rota pública para Classificação de Riscos (legado - consolidada)
  {
    path: 'classificacao-riscos/:token',
    loadComponent: () => import('./pages/public-classificacao-riscos/public-classificacao-riscos').then(m => m.PublicClassificacaoRiscosComponent),
    title: 'Classificação de Riscos - NAUE Consultoria',
  },

  // Rota pública para Classificação de Riscos por Grupo
  {
    path: 'classificacao-riscos-grupo/:token',
    loadComponent: () => import('./pages/public-classificacao-riscos-grupo/public-classificacao-riscos-grupo').then(m => m.PublicClassificacaoRiscosGrupoComponent),
    title: 'Classificação de Riscos - Grupo - NAUE Consultoria',
  },

  // Rota pública para Classificação de Riscos Consolidada (com visualização dos grupos)
  {
    path: 'classificacao-riscos-consolidado/:token',
    loadComponent: () => import('./pages/public-classificacao-riscos-consolidado/public-classificacao-riscos-consolidado').then(m => m.PublicClassificacaoRiscosConsolidadoComponent),
    title: 'Classificação de Riscos Consolidada - NAUE Consultoria',
  },

  // Rota pública para visualização do hub de mentoria
  {
    path: 'mentoria-hub/:token',
    loadComponent: () => import('./pages/public-mentoria-hub/public-mentoria-hub').then(m => m.PublicMentoriaHub),
    title: 'Programa de Mentoria - NAUE Consultoria',
  },

  // Rota pública para hub de vagas do cliente
  {
    path: 'vagas-hub/:token',
    loadComponent: () => import('./pages/public-vagas-hub/public-vagas-hub').then(m => m.PublicVagasHubComponent),
    title: 'Vagas Disponíveis - NAUE Consultoria',
  },

  // Rota de acesso negado
  {
    path: 'access-denied',
    loadComponent: () => import('./pages/access-denied/access-denied').then(m => m.AccessDeniedComponent),
    title: 'Acesso Negado - NAUE Consultoria',
  },

  // Páginas LGPD - públicas
  {
    path: 'politica-privacidade',
    loadComponent: () => import('./pages/lgpd-politica-privacidade/lgpd-politica-privacidade').then(m => m.LgpdPoliticaPrivacidadeComponent),
    title: 'Política de Privacidade - NAUE Consultoria',
  },
  {
    path: 'termos-uso',
    loadComponent: () => import('./pages/lgpd-termos-uso/lgpd-termos-uso').then(m => m.LgpdTermosUsoComponent),
    title: 'Termos de Uso - NAUE Consultoria',
  },
  {
    path: 'termos-uso-publico',
    loadComponent: () => import('./pages/lgpd-termos-uso-publico/lgpd-termos-uso-publico').then(m => m.LgpdTermosUsoPublicoComponent),
    title: 'Termos de Uso (Acesso Público) - NAUE Consultoria',
  },
  {
    path: 'encarregado-dados',
    loadComponent: () => import('./pages/lgpd-encarregado/lgpd-encarregado').then(m => m.LgpdEncarregadoComponent),
    title: 'Encarregado de Proteção de Dados - NAUE Consultoria',
  },

  // Rota para trocar senha - protegida apenas por autenticação
  {
    path: 'change-password',
    loadComponent: () => import('./components/change-password/change-password').then(m => m.ChangePasswordComponent),
    canActivate: [AuthGuard],
    title: 'Alterar Senha - NAUE Consultoria',
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent),
    canActivate: [AuthGuard, MustChangePasswordGuard],
    children: [
      // Rota padrão dentro de /home redireciona para dashboard
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },

      // Dashboard principal
      {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard-content/dashboard-content').then(m => m.DashboardContentComponent),
        title: 'Dashboard - NAUE Consultoria',
      },

      // Gestão de contratos
      {
        path: 'contratos',
        loadComponent: () => import('./components/contracts-table/contracts-table').then(m => m.ContractsTableComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Contratos - NAUE Consultoria',
      },

      // Novo contrato
      {
        path: 'contratos/novo',
        loadComponent: () => import('./components/contract-form/contract-form').then(m => m.ContractFormComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Novo Contrato - NAUE Consultoria',
      },

      // Visualizar contrato
      {
        path: 'contratos/visualizar/:id',
        loadComponent: () => import('./components/contract-view-page/contract-view-page').then(m => m.ContractViewPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Visualizar Contrato - NAUE Consultoria',
      },

      // Editar contrato
      {
        path: 'contratos/editar/:id',
        loadComponent: () => import('./components/contract-form/contract-form').then(m => m.ContractFormComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Contrato - NAUE Consultoria',
      },

      // Gestão de clientes
      {
        path: 'clientes',
        loadComponent: () => import('./components/clients-table/clients-table').then(m => m.ClientsTableComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Clientes - NAUE Consultoria',
      },

      // Novo cliente
      {
        path: 'clientes/novo',
        loadComponent: () => import('./components/new-client-page/new-client-page').then(m => m.NewClientPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Novo Cliente - NAUE Consultoria',
      },

      // Visualizar cliente
      {
        path: 'clientes/visualizar/:id',
        loadComponent: () => import('./components/client-view-page/client-view-page').then(m => m.ClientViewPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Detalhes do Cliente - NAUE Consultoria',
      },

      // Editar cliente
      {
        path: 'clientes/editar/:id',
        loadComponent: () => import('./components/new-client-page/new-client-page').then(m => m.NewClientPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Cliente - NAUE Consultoria',
      },

      // Gestão de serviços
      {
        path: 'servicos',
        loadComponent: () => import('./components/services-table/services-table').then(m => m.ServicesTableComponent),
        canActivate: [UserGuard],
        title: 'Serviços - NAUE Consultoria',
      },
      
      // Novo serviço
      {
        path: 'servicos/novo',
        loadComponent: () => import('./components/services-form/services-form').then(m => m.ServiceFormComponent),
        canActivate: [UserGuard],
        title: 'Novo Serviço - NAUE Consultoria',
      },
      
      // Editar serviço
      {
        path: 'servicos/editar/:id',
        loadComponent: () => import('./components/services-form/services-form').then(m => m.ServiceFormComponent),
        canActivate: [UserGuard],
        title: 'Editar Serviço - NAUE Consultoria',
      },

      // Gestão de propostas
      {
        path: 'propostas',
        loadComponent: () => import('./components/proposals-page/proposals-page').then(m => m.ProposalsPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Propostas - NAUE Consultoria',
      },

      // Nova proposta
      {
        path: 'propostas/nova',
        loadComponent: () => import('./components/proposal-form/proposal-form').then(m => m.ProposalFormComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Nova Proposta - NAUE Consultoria',
      },

      // Visualizar proposta
      {
        path: 'propostas/visualizar/:id',
        loadComponent: () => import('./components/proposal-view-page/proposal-view-page').then(m => m.ProposalViewPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Visualizar Proposta - NAUE Consultoria',
      },

      // Editar proposta
      {
        path: 'propostas/editar/:id',
        loadComponent: () => import('./components/proposal-form/proposal-form').then(m => m.ProposalFormComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Proposta - NAUE Consultoria',
      },

      // Relatórios - APENAS Admin (bloqueia Admin Gerencial)
      {
        path: 'relatorios',
        loadComponent: () => import('./components/reports-page/reports-page').then(m => m.ReportsPage),
        canActivate: [AdminOnlyGuard],
        title: 'Relatórios - NAUE Consultoria',
      },

      // Relatórios R&S - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'relatorios-rs',
        loadComponent: () => import('./pages/relatorios-rs/relatorios-rs').then(m => m.RelatoriosRsComponent),
        canActivate: [rsGuard],
        title: 'Relatórios R&S - NAUE Consultoria',
      },

      // Analytics R&S - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'analytics-rs',
        loadComponent: () => import('./pages/analytics-rs/analytics-rs').then(m => m.AnalyticsRsComponent),
        canActivate: [rsGuard],
        title: 'Analytics R&S - NAUE Consultoria',
      },

      // Analytics e métricas - APENAS Admin (bloqueia Admin Gerencial)
      {
        path: 'analytics',
        loadComponent: () => import('./components/analytics-page/analytics-page').then(m => m.AnalyticsPageComponent),
        canActivate: [AdminOnlyGuard],
        title: 'Analytics - NAUE Consultoria',
      },

      // Planejamento Estratégico - Admin e Admin Gerencial
      {
        path: 'planejamento-estrategico',
        loadComponent: () => import('./components/planejamento-estrategico-page/planejamento-estrategico-page').then(m => m.PlanejamentoEstrategicoPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Planejamento Estratégico - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/novo',
        loadComponent: () => import('./components/planejamento-form/planejamento-form').then(m => m.PlanejamentoFormComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Novo Planejamento Estratégico - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/editar/:id',
        loadComponent: () => import('./components/planejamento-form/planejamento-form').then(m => m.PlanejamentoFormComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Planejamento Estratégico - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/visualizar/:id',
        loadComponent: () => import('./components/planejamento-view/planejamento-view').then(m => m.PlanejamentoViewComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Visualizar Planejamento Estratégico - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/swot-consolidado/:id',
        loadComponent: () => import('./components/matriz-swot-consolidado/matriz-swot-consolidado').then(m => m.MatrizSwotConsolidadoComponent),
        canActivate: [AdminGerencialGuard],
        title: 'SWOT - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/swot-cruzamento/:id',
        loadComponent: () => import('./components/matriz-cruzamento-swot/matriz-cruzamento-swot').then(m => m.MatrizCruzamentoSwotComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Definição de Impacto - Cenários - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/analise-cenarios/:id',
        loadComponent: () => import('./components/analise-cenarios/analise-cenarios').then(m => m.AnaliseCenariosComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Análise de Cenários - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/analise-oportunidades/:id',
        loadComponent: () => import('./components/analise-oportunidades/analise-oportunidades').then(m => m.AniseOportunidadesComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Análise de Oportunidades - NAUE Consultoria',
      },
      {
        path: 'planejamento-estrategico/analise-ameacas/:id',
        loadComponent: () => import('./components/analise-ameacas/analise-ameacas').then(m => m.AnaliseAmeacasComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Análise de Ameaças - NAUE Consultoria',
      },

      // Recrutamento & Seleção - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'recrutamento-selecao',
        loadComponent: () => import('./pages/recrutamento-selecao/recrutamento-selecao').then(m => m.RecrutamentoSelecao),
        canActivate: [rsGuard],
        title: 'Recrutamento & Seleção - NAUE Consultoria',
      },

      // Nova Vaga - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'recrutamento-selecao/nova-vaga',
        loadComponent: () => import('./pages/nova-vaga/nova-vaga.component').then(m => m.NovaVagaComponent),
        canActivate: [rsGuard],
        title: 'Nova Vaga - NAUE Consultoria',
      },

      // Visualizar Vaga - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'recrutamento-selecao/visualizar/:id',
        loadComponent: () => import('./pages/visualizar-vaga/visualizar-vaga').then(m => m.VisualizarVagaComponent),
        canActivate: [rsGuard],
        title: 'Visualizar Vaga - NAUE Consultoria',
      },

      // Editar Vaga - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'recrutamento-selecao/editar/:id',
        loadComponent: () => import('./pages/editar-vaga/editar-vaga.component').then(m => m.EditarVagaComponent),
        canActivate: [rsGuard],
        title: 'Editar Vaga - NAUE Consultoria',
      },

      // Gerenciar Vagas R&S (Hub Público) - Admin, Admin Gerencial e Consultor R&S
      {
        path: 'gerenciar-rs',
        loadComponent: () => import('./pages/gerenciar-rs/gerenciar-rs').then(m => m.GerenciarRsComponent),
        canActivate: [rsGuard],
        title: 'Gerenciar Vagas R&S - NAUE Consultoria',
      },

      // Mentorias - Lista
      // Nova mentoria (cria múltiplos encontros)
      {
        path: 'mentorias/nova',
        loadComponent: () => import('./components/mentoria-editor/mentoria-editor').then(m => m.MentoriaEditor),
        canActivate: [AdminGerencialGuard],
        title: 'Nova Mentoria - NAUE Consultoria',
      },

      // Editar mentoria
      {
        path: 'mentorias/editar/:id',
        loadComponent: () => import('./components/mentoria-edit/mentoria-edit').then(m => m.MentoriaEdit),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Mentoria - NAUE Consultoria',
      },

      // Editar encontro individual de mentoria
      {
        path: 'mentorias/editar-encontro/:id',
        loadComponent: () => import('./components/mentoria-editor/mentoria-editor').then(m => m.MentoriaEditor),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Encontro - NAUE Consultoria',
      },

      // Visualizar detalhes da mentoria
      {
        path: 'mentorias/visualizar/:id',
        loadComponent: () => import('./components/mentoria-view/mentoria-view').then(m => m.MentoriaView),
        canActivate: [AdminGerencialGuard],
        title: 'Detalhes da Mentoria - NAUE Consultoria',
      },

      // Editor de conteúdo do encontro de mentoria
      {
        path: 'mentorias/:id/conteudo',
        loadComponent: () => import('./components/mentoria-conteudo-editor/mentoria-conteudo-editor').then(m => m.MentoriaConteudoEditor),
        canActivate: [AdminGerencialGuard],
        title: 'Editar Conteúdo - NAUE Consultoria',
      },

      {
        path: 'mentorias',
        loadComponent: () => import('./components/mentoria-list/mentoria-list').then(m => m.MentoriaList),
        canActivate: [AdminGerencialGuard],
        title: 'Mentorias - NAUE Consultoria',
      },

      // Rotinas
      {
        path: 'rotinas',
        loadComponent: () => import('./components/routines-page/routines-page').then(m => m.RoutinesPageComponent),
        canActivate: [UserGuard],
        title: 'Rotinas - NAUE Consultoria',
      },
      
      // Visualizar rotina
      {
        path: 'rotinas/visualizar/:id',
        loadComponent: () => import('./components/routine-view-page/routine-view-page').then(m => m.RoutineViewPageComponent),
        canActivate: [UserGuard],
        title: 'Detalhes da Rotina - NAUE Consultoria',
      },

      // Acompanhamento de serviço
      {
        path: 'rotinas/:routineId/servico/:serviceId',
        loadComponent: () => import('./components/service-tracking-page/service-tracking-page').then(m => m.ServiceTrackingPageComponent),
        canActivate: [UserGuard],
        title: 'Acompanhamento de Serviço - NAUE Consultoria',
      },

      // Gestão de usuários - Admin Gerencial pode APENAS visualizar
      {
        path: 'usuarios',
        loadComponent: () => import('./components/users-page/users-page').then(m => m.UsersPageComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Usuários - NAUE Consultoria',
      },

      // Novo usuário - APENAS Admin
      {
        path: 'usuarios/novo',
        loadComponent: () => import('./components/new-user-page/new-user-page').then(m => m.NewUserPageComponent),
        canActivate: [AdminOnlyGuard],
        title: 'Novo Usuário - NAUE Consultoria',
      },

      // Editar usuário - APENAS Admin
      {
        path: 'usuarios/editar/:id',
        loadComponent: () => import('./components/new-user-page/new-user-page').then(m => m.NewUserPageComponent),
        canActivate: [AdminOnlyGuard],
        title: 'Editar Usuário - NAUE Consultoria',
      },

      // Configurações do sistema
      {
        path: 'configuracoes',
        loadComponent: () => import('./components/settings-page/settings-page').then(m => m.SettingsPageComponent),
        title: 'Configurações - NAUE Consultoria',
      },

      // LGPD - Solicitações de titular (admin)
      {
        path: 'lgpd/solicitacoes',
        loadComponent: () => import('./pages/admin-lgpd-solicitacoes/admin-lgpd-solicitacoes').then(m => m.AdminLgpdSolicitacoesComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Solicitações LGPD - NAUE Consultoria',
      },

      // Gerenciar Estados de Atuação - Admin e Admin Gerencial
      {
        path: 'estados-atuacao',
        loadComponent: () => import('./pages/gerenciar-estados/gerenciar-estados.component').then(m => m.GerenciarEstadosComponent),
        canActivate: [AdminGerencialGuard],
        title: 'Estados de Atuação - NAUE Consultoria',
      },

      // Redirecionamentos para compatibilidade com rotas antigas
      { path: 'contracts', redirectTo: 'contratos', pathMatch: 'full' },
      { path: 'contracts/new', redirectTo: 'contratos/novo', pathMatch: 'full' },
      { path: 'contracts/view/:id', redirectTo: 'contratos/visualizar/:id', pathMatch: 'full' },
      { path: 'contracts/edit/:id', redirectTo: 'contratos/editar/:id', pathMatch: 'full' },
      
      { path: 'clients', redirectTo: 'clientes', pathMatch: 'full' },
      { path: 'clients/new', redirectTo: 'clientes/novo', pathMatch: 'full' },
      { path: 'clients/view/:id', redirectTo: 'clientes/visualizar/:id', pathMatch: 'full' },
      { path: 'clients/edit/:id', redirectTo: 'clientes/editar/:id', pathMatch: 'full' },
      
      { path: 'services', redirectTo: 'servicos', pathMatch: 'full' },
      { path: 'services/new', redirectTo: 'servicos/novo', pathMatch: 'full' },
      { path: 'services/edit/:id', redirectTo: 'servicos/editar/:id', pathMatch: 'full' },
      
      { path: 'proposals', redirectTo: 'propostas', pathMatch: 'full' },
      { path: 'proposals/new', redirectTo: 'propostas/nova', pathMatch: 'full' },
      { path: 'proposals/view/:id', redirectTo: 'propostas/visualizar/:id', pathMatch: 'full' },
      { path: 'proposals/edit/:id', redirectTo: 'propostas/editar/:id', pathMatch: 'full' },
      
      { path: 'reports', redirectTo: 'relatorios', pathMatch: 'full' },
      { path: 'routines', redirectTo: 'rotinas', pathMatch: 'full' },
      { path: 'routines/:id', redirectTo: 'rotinas/visualizar/:id', pathMatch: 'full' },
      { path: 'rotinas/:id', redirectTo: 'rotinas/visualizar/:id', pathMatch: 'full' },
      
      { path: 'users', redirectTo: 'usuarios', pathMatch: 'full' },
      { path: 'users/new', redirectTo: 'usuarios/novo', pathMatch: 'full' },
      { path: 'users/edit/:id', redirectTo: 'usuarios/editar/:id', pathMatch: 'full' },
      
      { path: 'settings', redirectTo: 'configuracoes', pathMatch: 'full' },
    ],
  },

  // Rota wildcard para páginas não encontradas - redireciona para login
  {
    path: '**',
    redirectTo: '/login',
  },
];