export type ActivityType =
  | 'commerce'
  | 'service'
  | 'commerce_and_service'
  | 'passenger_transport';

export type IvaReductionTier =
  | 'none'
  | 'intellectual_30'
  | 'health_education_60';

export interface CnaeItem {
  readonly code: string;
  readonly name: string;
  readonly category: string;
  readonly activityType: ActivityType;
  readonly isMeiAllowed: boolean;
  readonly ivaReductionTier: IvaReductionTier;
  readonly keywords: readonly string[];
  readonly legalNote?: string;
}

export const CNAE_CATALOG: readonly CnaeItem[] = [
  // Comércio
  {
    code: '4781-4/00',
    name: 'Comerciante de Vestuário e Acessórios',
    category: 'Comércio',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['roupa', 'loja', 'moda', 'vestuario', 'varejo', 'comercio'],
  },
  {
    code: '4712-1/00',
    name: 'Merceeiro / Minimercado',
    category: 'Comércio',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['mercado', 'mercearia', 'alimentos', 'varejo', 'comercio'],
  },
  {
    code: '4772-5/00',
    name: 'Comerciante de Cosméticos e Perfumaria',
    category: 'Comércio',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['cosmeticos', 'perfume', 'maquiagem', 'revendedora', 'beleza'],
  },
  {
    code: '4751-2/01',
    name: 'Comerciante de Equipamentos de Informática',
    category: 'Comércio',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['informatica', 'computador', 'hardware', 'loja', 'eletronicos'],
  },
  {
    code: '4789-0/99',
    name: 'Artesão / Venda de Produtos Artesanais',
    category: 'Comércio',
    activityType: 'commerce_and_service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['artesao', 'artesanato', 'feito a mao', 'encomenda'],
  },
  {
    code: '4789-0/04',
    name: 'Comerciante de Artigos para Pets',
    category: 'Comércio',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['petshop', 'pet', 'racao', 'animais', 'cachorro', 'gato'],
  },

  // Serviços Gerais
  {
    code: '4321-5/00',
    name: 'Eletricista Independente',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['eletricista', 'instalacao', 'eletrica', 'reparo', 'manutencao'],
  },
  {
    code: '4322-3/01',
    name: 'Encanador / Bombeiro Hidráulico',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['encanador', 'hidraulica', 'vazamento', 'manutencao'],
  },
  {
    code: '4330-4/04',
    name: 'Pintor de Edifícios',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['pintor', 'pintura', 'reforma', 'obra'],
  },
  {
    code: '4399-1/03',
    name: 'Pedreiro / Pequenas Reformas',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['pedreiro', 'obra', 'construcao', 'reforma'],
  },
  {
    code: '8121-4/00',
    name: 'Diarista / Limpeza Residencial e Comercial',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['diarista', 'faxineira', 'limpeza', 'higienizacao'],
  },
  {
    code: '9511-8/00',
    name: 'Técnico de Manutenção de Computadores',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['manutencao', 'conserto', 'computador', 'notebook', 'formatacao'],
  },
  {
    code: '7420-0/01',
    name: 'Fotógrafo(a) Independente',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['fotografo', 'foto', 'ensaio', 'eventos', 'casamento'],
  },
  {
    code: '8599-6/99',
    name: 'Professor(a) Particular / Instrutor de Cursos Livres',
    category: 'Serviços Gerais',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['professor', 'aula particular', 'reforco', 'instrutor', 'idiomas'],
  },

  // Estética e Beleza
  {
    code: '9602-5/01',
    name: 'Cabeleireiro(a) / Barbeiro(a)',
    category: 'Estética e Beleza',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['cabeleireiro', 'barbeiro', 'salao', 'barbearia', 'cabelo'],
  },
  {
    code: '9602-5/01-M',
    name: 'Manicure / Pedicure',
    category: 'Estética e Beleza',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['manicure', 'pedicure', 'unha', 'esmalteria', 'nail designer'],
  },
  {
    code: '9602-5/02',
    name: 'Esteticista / Maquiador(a) Independente',
    category: 'Estética e Beleza',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['esteticista', 'maquiadora', 'limpeza de pele', 'sobrancelha', 'cilios'],
  },
  {
    code: '9602-5/02-D',
    name: 'Depilador(a) Independente',
    category: 'Estética e Beleza',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['depilacao', 'depiladora', 'estetica', 'beleza'],
  },

  // Alimentação
  {
    code: '5620-1/04',
    name: 'Marmiteiro(a) / Fornecimento de Alimentos Preparados',
    category: 'Alimentação',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['marmita', 'marmitex', 'comida', 'cozinha', 'delivery', 'alimentacao'],
  },
  {
    code: '1091-1/02',
    name: 'Confeiteiro(a) / Boleiro(a)',
    category: 'Alimentação',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['confeiteira', 'bolo', 'doce', 'padaria', 'encomenda'],
  },
  {
    code: '5612-1/00',
    name: 'Vendedor(a) Ambulante de Alimentos',
    category: 'Alimentação',
    activityType: 'commerce',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['ambulante', 'food truck', 'lanche', 'salgado', 'rua'],
  },

  // Transporte
  {
    code: '4923-0/01',
    name: 'Motorista de Aplicativo (Uber / 99)',
    category: 'Transporte',
    activityType: 'passenger_transport',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['motorista', 'uber', '99', 'app', 'aplicativo', 'transporte'],
    legalNote:
      'Para motoristas e entregadores de app, a LC 214/2025 prevê regras específicas de base de cálculo (como percentual de abatimento operacional sobre receita bruta).',
  },
  {
    code: '5320-2/02',
    name: 'Motoboy / Entregador Independente',
    category: 'Transporte',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['motoboy', 'entregador', 'ifood', 'delivery', 'frete', 'moto'],
  },
  {
    code: '4930-2/01',
    name: 'Carreto / Pequenos Fretes Municipais',
    category: 'Transporte',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['frete', 'carreto', 'mudanca', 'transporte', 'utilitario'],
  },

  // Tecnologia e TI
  {
    code: '6201-5/01',
    name: 'Desenvolvedor de Software / Programador',
    category: 'Tecnologia e TI',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'none',
    keywords: ['programador', 'desenvolvedor', 'dev', 'software', 'ti', 'sistemas', 'frontend', 'backend'],
    legalNote: 'Atividade intelectual de TI não permitida no MEI (Resolução CGSN nº 140).',
  },
  {
    code: '6204-0/00',
    name: 'Consultor de TI / Arquitetura de Sistemas',
    category: 'Tecnologia e TI',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'none',
    keywords: ['consultor', 'ti', 'tecnologia', 'cloud', 'devops', 'sistemas'],
    legalNote: 'Consultoria de TI é vedada ao MEI.',
  },
  {
    code: '6209-1/00',
    name: 'Suporte Técnico em Informática (Help Desk)',
    category: 'Tecnologia e TI',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'none',
    keywords: ['suporte', 'help desk', 'infraestrutura', 'redes', 'ti'],
    legalNote: 'Apenas reparação/manutenção física de computadores (9511-8/00) é permitida no MEI.',
  },
  {
    code: '6319-4/00',
    name: 'Cientista / Analista de Dados Independente',
    category: 'Tecnologia e TI',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'none',
    keywords: ['dados', 'data science', 'analytics', 'bi', 'ia', 'inteligencia artificial'],
    legalNote: 'Atividade técnica/intelectual vedada ao MEI.',
  },

  // Design e Marketing
  {
    code: '7410-2/99',
    name: 'Designer Gráfico / UX / UI',
    category: 'Design e Marketing',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'none',
    keywords: ['designer', 'design', 'ux', 'ui', 'grafico', 'branding', 'identidade visual'],
    legalNote: 'Criação de design gráfico e UX/UI é vedada ao MEI.',
  },
  {
    code: '7319-0/03',
    name: 'Social Media / Gestor de Tráfego / Marketing Digital',
    category: 'Design e Marketing',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'none',
    keywords: ['social media', 'marketing', 'trafego', 'publicidade', 'copywriter', 'digital'],
    legalNote: 'Publicidade e consultoria de marketing digital são vedadas ao MEI.',
  },
  {
    code: '5911-1/99',
    name: 'Editor(a) de Vídeo / Produtor(a) de Conteúdo Independente',
    category: 'Design e Marketing',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['editor de video', 'video', 'youtube', 'reels', 'audiovisual', 'criador'],
    legalNote: 'Enquadramento permitido como editor de vídeo/filmagem independente para MEI.',
  },
  {
    code: '7319-0/02',
    name: 'Promotor(a) de Vendas / Ações Promocionais',
    category: 'Design e Marketing',
    activityType: 'service',
    isMeiAllowed: true,
    ivaReductionTier: 'none',
    keywords: ['promotor', 'vendas', 'eventos', 'divulgacao', 'marketing'],
  },

  // Profissões Intelectuais (Art. 127 LC 214/2025 — redução de 30%)
  {
    code: '6911-7/01',
    name: 'Advogado(a)',
    category: 'Profissões Intelectuais',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'intellectual_30',
    keywords: ['advogado', 'advocacia', 'juridico', 'direito', 'oab'],
    legalNote: 'Profissão regulamentada vedada ao MEI. Elegível à redução de 30% de IBS/CBS (Art. 127 LC 214/2025).',
  },
  {
    code: '6920-6/01',
    name: 'Contador(a) / Técnico Contábil',
    category: 'Profissões Intelectuais',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'intellectual_30',
    keywords: ['contador', 'contabilidade', 'crc', 'fiscal', 'tributario'],
    legalNote: 'Profissão regulamentada vedada ao MEI. Elegível à redução de 30% de IBS/CBS (Art. 127 LC 214/2025).',
  },
  {
    code: '7112-0/00',
    name: 'Engenheiro(a)',
    category: 'Profissões Intelectuais',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'intellectual_30',
    keywords: ['engenheiro', 'engenharia', 'crea', 'civil', 'eletrica', 'mecanica', 'projeto'],
    legalNote: 'Profissão regulamentada vedada ao MEI. Elegível à redução de 30% de IBS/CBS (Art. 127 LC 214/2025).',
  },
  {
    code: '7111-1/00',
    name: 'Arquiteto(a) e Urbanista',
    category: 'Profissões Intelectuais',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'intellectual_30',
    keywords: ['arquiteto', 'arquitetura', 'cau', 'urbanismo', 'interiores', 'projeto'],
    legalNote: 'Profissão regulamentada vedada ao MEI. Elegível à redução de 30% de IBS/CBS (Art. 127 LC 214/2025).',
  },
  {
    code: '7020-4/00',
    name: 'Administrador(a) / Economista / Consultor Empresarial',
    category: 'Profissões Intelectuais',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'intellectual_30',
    keywords: ['administrador', 'economista', 'consultoria', 'gestao', 'cra', 'corecon'],
    legalNote: 'Redução de 30% de IBS/CBS aplicável às profissões do Art. 127 LC 214/2025 com registro em conselho.',
  },
  {
    code: '9313-1/00',
    name: 'Personal Trainer / Educador(a) Físico(a)',
    category: 'Profissões Intelectuais',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'intellectual_30',
    keywords: ['personal', 'trainer', 'educador fisico', 'cref', 'academia', 'treino'],
    legalNote: 'Atividade vedada ao MEI. Redução de 30% de IBS/CBS (Art. 127 LC 214/2025).',
  },

  // Saúde (Arts. 128/130 e Anexo III LC 214/2025 — redução de 60%)
  {
    code: '8630-5/03',
    name: 'Médico(a)',
    category: 'Saúde',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'health_education_60',
    keywords: ['medico', 'medicina', 'crm', 'clinica', 'consulta', 'saude'],
    legalNote: 'Vedado ao MEI. Elegível à redução de 60% de IBS/CBS para saúde humana (LC 214/2025).',
  },
  {
    code: '8630-5/04',
    name: 'Dentista / Odontólogo(a)',
    category: 'Saúde',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'health_education_60',
    keywords: ['dentista', 'odontologia', 'cro', 'clinica', 'saude'],
    legalNote: 'Vedado ao MEI. Elegível à redução de 60% de IBS/CBS para saúde humana (LC 214/2025).',
  },
  {
    code: '8650-0/03',
    name: 'Psicólogo(a)',
    category: 'Saúde',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'health_education_60',
    keywords: ['psicologo', 'psicologia', 'terapia', 'crp', 'saude mental'],
    legalNote: 'Vedado ao MEI. Elegível à redução de 60% de IBS/CBS para saúde humana (LC 214/2025).',
  },
  {
    code: '8650-0/04',
    name: 'Fisioterapeuta',
    category: 'Saúde',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'health_education_60',
    keywords: ['fisioterapeuta', 'fisioterapia', 'crefito', 'pilates', 'saude'],
    legalNote: 'Vedado ao MEI. Elegível à redução de 60% de IBS/CBS para saúde humana (LC 214/2025).',
  },
  {
    code: '8650-0/02',
    name: 'Nutricionista',
    category: 'Saúde',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'health_education_60',
    keywords: ['nutricionista', 'nutricao', 'crn', 'dieta', 'saude'],
    legalNote: 'Vedado ao MEI. Elegível à redução de 60% de IBS/CBS para saúde humana (LC 214/2025).',
  },
  {
    code: '8650-0/06',
    name: 'Fonoaudiólogo(a)',
    category: 'Saúde',
    activityType: 'service',
    isMeiAllowed: false,
    ivaReductionTier: 'health_education_60',
    keywords: ['fonoaudiologo', 'fono', 'crfa', 'saude', 'terapia'],
    legalNote: 'Vedado ao MEI. Elegível à redução de 60% de IBS/CBS para saúde humana (LC 214/2025).',
  },
];

export const CNAE_CATEGORIES: readonly string[] = Array.from(
  new Set(CNAE_CATALOG.map((item) => item.category)),
);

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function searchCnaes(query: string, category?: string): CnaeItem[] {
  const normalizedQuery = normalizeText(query);
  const normalizedCategory =
    category && category !== 'Todas' ? normalizeText(category) : null;

  return CNAE_CATALOG.filter((item) => {
    if (normalizedCategory && normalizeText(item.category) !== normalizedCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchable = [
      item.code,
      item.name,
      item.category,
      ...item.keywords,
    ]
      .map(normalizeText)
      .join(' ');

    return searchable.includes(normalizedQuery);
  });
}
