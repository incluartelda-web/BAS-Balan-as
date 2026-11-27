export type ProductCategory = 'Todos' | 'Comerciais' | 'Industriais' | 'Precisão' | 'Acessórios';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, 'Todos'>;
  priceMzn: number;
  capacitySummary: string;
  precisionSummary: string;
  stockLabel: string;
  warranty: string;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  calibrationFeeMzn: number;
  specs: ProductSpec[];
  applications: string[];
  featured?: boolean;
}

export const COMPANY_INFO = {
  shortName: 'BAS',
  legalName: 'Balança Acessoria e Serviços, LDA',
  slogan: 'Sua Solução de Balanças',
  taglineEn: 'Your Scale Solution',
  phonePrimary: '+258 87 3940 555',
  phoneSecondary: '+258 84 2179 571',
  whatsappNumber: '258873940555',
  address: 'Maputo — Bairro de Hulene, Rua da Beira',
  facebookName: 'Balança Acessoria e Serviços, LDA',
  hoursWeekdays: 'Segunda a Sexta: 08h00 – 17h00',
  hoursSaturday: 'Sábado: 08h00 – 12h30',
  freeDeliveryThresholdMzn: 50000,
  weighbridgeImage: './assets/aistudio/IMG_20240127_110150_449_3f8bc010.jpg',
  posterLogoImage: './assets/aistudio/IMG_20240127_212231_783_75cda4bc.jpg',
  bannerImage: './assets/aistudio/BAS_Banner_b4c7767f.png',
};

export const HERO_SHOWCASE_ITEMS = [
  {
    id: 'weighbridge',
    label: 'Ponte-Báscula em Obra',
    title: 'Montagem de Ponte-Báscula Rodoviária',
    subtitle: 'Estrutura metálica reforçada e células digitais · Instalação em Moçambique',
    image: './assets/aistudio/IMG_20240127_110150_449_3f8bc010.jpg',
    fit: 'cover' as const,
  },
  {
    id: 'platform-inox',
    label: 'Plataforma Inox',
    title: 'Balança de Plataforma em Aço Inox 300 kg',
    subtitle: 'Indicador remoto retroiluminado · Indústria alimentar e pescas',
    image: './assets/aistudio/i__24__-_Copia_82ec8e8d.jpeg',
    fit: 'contain' as const,
  },
  {
    id: 'commercial-cas',
    label: 'Comercial CAS',
    title: 'Balança Comercial Digital CAS com Coluna',
    subtitle: 'Duplo visor LED de alto brilho · Retalho, talhos e supermercados',
    image: './assets/aistudio/1925.970_7c601d0f.jpg',
    fit: 'contain' as const,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'cas-commercial-30',
    sku: 'BAS-COM-030',
    name: 'Balança Comercial Digital CAS com Coluna',
    shortName: 'Comercial CAS 30 kg',
    category: 'Comerciais',
    priceMzn: 18500,
    capacitySummary: '30 kg',
    precisionSummary: 'Divisão 5 g',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/1925.970_7c601d0f.jpg',
    imageAlt: 'Balança comercial digital CAS com prato de aço inox e coluna com visor LED vermelho',
    summary: 'Duplo visor LED de fácil leitura para operador e cliente, com prato removível em aço inoxidável.',
    description:
      'Concebida para atendimento contínuo em talhos, mercearias, padarias, mercados e frutarias em Moçambique. A coluna elevada proporciona total transparência na pesagem para o cliente, enquanto a bateria recarregável garante continuidade mesmo em oscilações de energia.',
    calibrationFeeMzn: 2000,
    featured: true,
    specs: [
      { label: 'Capacidade Máxima', value: '30 kg' },
      { label: 'Divisão / Precisão', value: '5 g (e = d)' },
      { label: 'Prato de Pesagem', value: 'Aço Inox 340 × 235 mm' },
      { label: 'Visor', value: 'Duplo LED vermelho (Base + Torre)' },
      { label: 'Alimentação', value: '220V AC + Bateria interna recarregável' },
      { label: 'Funções', value: 'Tara, Zero, Memória de preços, Auto-desligar' },
    ],
    applications: ['Talhos e Peixarias', 'Mercearias e Minimercados', 'Padarias e Pastelarias'],
  },
  {
    id: 'demcom-precision-3000',
    sku: 'BAS-PRC-003',
    name: 'Balança de Precisão Digital DEMCOM',
    shortName: 'Precisão DEMCOM 3 kg',
    category: 'Precisão',
    priceMzn: 14200,
    capacitySummary: '3.000 g',
    precisionSummary: 'Divisão 0,01 g',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/54324191_c720efd6.jpg',
    imageAlt: 'Balança de precisão digital DEMCOM com prato quadrado em aço inox e visor LCD',
    summary: 'Alta resolução de centésimas de grama com bolha de nivelamento frontal e calibração rápida.',
    description:
      'Equipamento compacto de alta estabilidade para laboratórios, farmácias, controlo de qualidade, ourivesaria e cozinhas técnicas. Dispõe de teclado selado, tecla dedicada de calibração externa (CAL), múltiplos modos de unidade e nível integrado.',
    calibrationFeeMzn: 2500,
    featured: true,
    specs: [
      { label: 'Capacidade Máxima', value: '3.000 g (3 kg)' },
      { label: 'Resolução', value: '0,01 g' },
      { label: 'Prato', value: 'Aço Inox escovado 165 × 165 mm' },
      { label: 'Visor', value: 'LCD de alto contraste com indicador de bateria' },
      { label: 'Nivelamento', value: 'Bolha de nível integrada + pés ajustáveis' },
      { label: 'Alimentação', value: 'Adaptador 220V + Bateria interna' },
    ],
    applications: ['Laboratórios e Farmácias', 'Cozinhas Industriais e Pastelaria', 'Controlo de Amostras'],
  },
  {
    id: 'inox-platform-300',
    sku: 'BAS-IND-300',
    name: 'Balança de Plataforma em Aço Inox com Indicador Remoto',
    shortName: 'Plataforma Inox 300 kg',
    category: 'Industriais',
    priceMzn: 36500,
    capacitySummary: '300 kg',
    precisionSummary: 'Divisão 50 g',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/i__24__-_Copia_82ec8e8d.jpeg',
    imageAlt: 'Plataforma de pesagem em aço inoxidável com indicador digital LCD ligado por cabo',
    summary: 'Superfície higiénica em aço inoxidável resistente à corrosão com visor remoto destacável.',
    description:
      'Ideal para ambientes húmidos, processamento de pescado, matadouros, indústria agroalimentar e recepção de mercadoria. O cabo blindado permite posicionar o indicador digital na parede ou bancada com máxima protecção.',
    calibrationFeeMzn: 3000,
    featured: true,
    specs: [
      { label: 'Capacidade Máxima', value: '300 kg' },
      { label: 'Divisão', value: '50 g' },
      { label: 'Dimensão da Plataforma', value: '600 × 600 mm' },
      { label: 'Estrutura', value: 'Cobertura em Aço Inox 304 + pés antiderrapantes' },
      { label: 'Indicador', value: 'Remoto com cabo flexível e funções Tara/Contagem' },
      { label: 'Alimentação', value: '220V AC / Bateria recarregável' },
    ],
    applications: ['Pescas e Frigoríficos', 'Indústria Alimentar', 'Armazéns de Recepção'],
  },
  {
    id: 'floor-platform-1500',
    sku: 'BAS-IND-1500',
    name: 'Plataforma Industrial de Piso Compacta',
    shortName: 'Plataforma Piso 1,5 t',
    category: 'Industriais',
    priceMzn: 54000,
    capacitySummary: '1.500 kg',
    precisionSummary: 'Divisão 200 g',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/IMG_20240127_211944_683_e3f73569.jpg',
    imageAlt: 'Plataforma de pesagem industrial em chapa xadrez antiderrapante com indicador LED vermelho',
    summary: 'Chapa xadrez antiderrapante de aço carbono reforçado com 4 células de carga e visor LED.',
    description:
      'Construída para suportar cargas diárias de sacaria, caixas pesadas, sucata e volumes industriais. Equipada com 4 pés niveladores articulados e indicador digital LED vermelho de alta visibilidade em armazéns pouco iluminados.',
    calibrationFeeMzn: 4000,
    featured: true,
    specs: [
      { label: 'Capacidade Máxima', value: '1.500 kg (1,5 t)' },
      { label: 'Divisão', value: '200 g' },
      { label: 'Dimensão da Plataforma', value: '1.000 × 1.000 mm' },
      { label: 'Superfície', value: 'Chapa xadrez antiderrapante pintada a epoxy' },
      { label: 'Sensores', value: '4 células de carga Shear Beam calibradas' },
      { label: 'Indicador', value: 'Digital LED vermelho com acumulação de pesagens' },
    ],
    applications: ['Armazéns de Cereais e Sacaria', 'Logística e Transitários', 'Reciclagem e Metalurgia'],
  },
  {
    id: 'heavy-floor-3000',
    sku: 'BAS-IND-3000',
    name: 'Plataforma Industrial Pesada de Baixo Perfil',
    shortName: 'Plataforma Pesada 3 t',
    category: 'Industriais',
    priceMzn: 78500,
    capacitySummary: '3.000 kg',
    precisionSummary: 'Divisão 500 g',
    stockLabel: 'Por encomenda · 3 dias',
    warranty: '18 meses',
    image: './assets/aistudio/IMG_20240127_110151_135_abd7bcc4.jpg',
    imageAlt: 'Plataforma industrial pesada de piso com indicador digital de alta visibilidade conectado por cabo',
    summary: 'Plataforma de grande formato 1,2m × 1,2m preparada para paletes completas e porta-paletes.',
    description:
      'Solução robusta para operações portuárias, fábricas, moinhos e centros de distribuição. Possui caixa de junção protegida contra poeira, estrutura soldada de longa durabilidade e indicador com cabo blindado de 5 metros.',
    calibrationFeeMzn: 5500,
    specs: [
      { label: 'Capacidade Máxima', value: '3.000 kg (3 t)' },
      { label: 'Divisão', value: '500 g' },
      { label: 'Dimensão da Plataforma', value: '1.200 × 1.200 mm (perfil baixo)' },
      { label: 'Cabo de Ligação', value: '5 metros blindado anti-esmagamento' },
      { label: 'Proteção', value: 'Pintura anticorrosiva industrial' },
      { label: 'Alimentação', value: '220V AC + Bateria 6V/4Ah integrada' },
    ],
    applications: ['Fábricas e Moinhos', 'Centros de Distribuição', 'Cargas Paletizadas'],
  },
  {
    id: 'indicator-xk3118t4',
    sku: 'BAS-ACE-3118',
    name: 'Indicador Digital Industrial Inox FB-XK3118T4',
    shortName: 'Indicador FB-XK3118T4',
    category: 'Acessórios',
    priceMzn: 16800,
    capacitySummary: 'Até 8 células',
    precisionSummary: 'LCD Retroiluminado',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/IMG_20240127_110150_958_ba6387f5.jpg',
    imageAlt: 'Indicador digital de pesagem em aço inoxidável modelo FB-XK3118T4 com visor LCD azul',
    summary: 'Visor controlador em aço inoxidável com suporte orientável e dígitos grandes em LCD azul.',
    description:
      'Substituto universal de alto desempenho para plataformas de piso, balanças de gado e sistemas industriais. Caixa estanque em aço inox com teclado de membrana selado, função de retenção de pico (Hold) e interface para impressora.',
    calibrationFeeMzn: 2500,
    specs: [
      { label: 'Modelo', value: 'FB-XK3118T4' },
      { label: 'Invólucro', value: 'Aço Inoxidável com suporte de mesa/parede' },
      { label: 'Visor', value: 'LCD 6 dígitos com retroiluminação azul' },
      { label: 'Capacidade de Ligação', value: 'Até 8 células de carga (350 Ω)' },
      { label: 'Comunicação', value: 'Porta série RS232 para PC / Impressora' },
      { label: 'Bateria', value: 'Interna recarregável (autonomia > 40h)' },
    ],
    applications: ['Reposição em Plataformas', 'Balanças de Gado', 'Integração com Impressoras'],
  },
  {
    id: 'loadcell-revere-2t',
    sku: 'BAS-ACE-ACB2T',
    name: 'Célula de Carga Shear Beam Revere ACB 2t',
    shortName: 'Célula Revere 2 t',
    category: 'Acessórios',
    priceMzn: 9400,
    capacitySummary: '2.000 kg',
    precisionSummary: 'Classe C4',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/ACB-2t-800x800_deea2ac7.jpg',
    imageAlt: 'Célula de carga industrial Revere Transducers modelo ACB 2t Classe C4 em aço inox',
    summary: 'Transdutor de cisalhamento (Shear Beam) classe de precisão C4 para plataformas e tanques.',
    description:
      'Peça de reposição técnica de alta precisão fabricada em liga de aço inoxidável selada hermeticamente contra humidade. Ideal para manutenção preventiva e reparação de plataformas industriais de 1t a 5t.',
    calibrationFeeMzn: 1800,
    specs: [
      { label: 'Marca / Modelo', value: 'Revere Transducers · ACB' },
      { label: 'Capacidade Nominal', value: '2 t (2.000 kg)' },
      { label: 'Classe de Precisão', value: 'OIML C4' },
      { label: 'Tipo', value: 'Shear Beam (Viga de Cisalhamento)' },
      { label: 'Material', value: 'Aço Inoxidável selado IP67' },
      { label: 'Sensibilidade', value: '2.0 mV/V ± 0.1%' },
    ],
    applications: ['Plataformas de 4 Células', 'Silos e Misturadores', 'Reparação Técnica'],
  },
  {
    id: 'loadcell-compression-30t',
    sku: 'BAS-ACE-LC30T',
    name: 'Célula de Carga de Ponte-Báscula com Esfera 30t',
    shortName: 'Célula Ponte-Báscula 30 t',
    category: 'Acessórios',
    priceMzn: 24900,
    capacitySummary: '30.000 kg',
    precisionSummary: 'Ponte-Báscula',
    stockLabel: 'Em stock · Maputo',
    warranty: '12 meses',
    image: './assets/aistudio/IMG_20240127_110150_940_3fdfdcac.jpg',
    imageAlt: 'Célula de carga pesada com esfera central e base de montagem para ponte-báscula rodoviária',
    summary: 'Conjunto transdutor de dupla viga com esfera auto-alinhante para básculas rodoviárias.',
    description:
      'Projetada para absorver dilatações térmicas e travagens de camiões pesados sem perda de linearidade. Fornecida completa com base inferior reforçada, esfera em aço temperado e topo de apoio para substituição imediata em obra.',
    calibrationFeeMzn: 6000,
    specs: [
      { label: 'Capacidade Nominal', value: '30 t (disponível também em 40 t)' },
      { label: 'Montagem', value: 'Auto-alinhante com esfera em aço temperado' },
      { label: 'Proteção Ambiental', value: 'IP68 (resistente a chuva e poeira)' },
      { label: 'Sobrecarga Segura', value: '150% da capacidade nominal' },
      { label: 'Aplicação', value: 'Pontes-báscula rodoviárias e ferroviárias' },
      { label: 'Compatibilidade', value: 'Sistemas analógicos e caixas de junção 4/6/8 vias' },
    ],
    applications: ['Pontes-Báscula de Camiões', 'Pedreiras e Cimenteiras', 'Terminais Portuários'],
  },
];

export const SERVICE_PILLARS = [
  {
    index: '01.',
    title: 'Calibração de Precisão',
    description:
      'Ajuste e verificação metrológica com massas-padrão certificadas para garantir leituras fiáveis e conformidade em balanças comerciais, industriais e de laboratório.',
  },
  {
    index: '02.',
    title: 'Reparação e Diagnóstico Técnico',
    description:
      'Diagnóstico preciso de avarias eletrónicas e mecânicas com substituição rápida de células de carga, placas, cabos, adaptadores e baterias.',
  },
  {
    index: '03.',
    title: 'Montagem de Pontes-Báscula',
    description:
      'Instalação completa, nivelamento, ligação de caixas de junção e aferição de pontes-báscula rodoviárias para empresas de transporte, logística e construção.',
  },
  {
    index: '04.',
    title: 'Acessórios e Peças Originais',
    description:
      'Stock permanente em Maputo de indicadores digitais, pesos de calibração, impressoras térmicas, adaptadores de energia, baterias e plataformas de pesagem.',
  },
];

export function formatMzn(value: number): string {
  return `${value.toLocaleString('pt-MZ').replace(/,/g, '.')} MT`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
