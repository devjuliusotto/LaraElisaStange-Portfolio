export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  category: string
  coverImage: string
  year: string
  tags: string[]
  context: string
  challenge: string
  solution: string
  results: string
  gallery: string[]
  downloads: Array<{ label: string; file: string }>
}

export const projects: Project[] = [
  {
    id: 'calculadora',
    title: 'Calculadora de Receitas',
    subtitle: 'Ficha técnica interativa com cálculo de custo por pessoa em tempo real',
    description: 'Transformação de uma planilha de fichas técnicas em uma ferramenta web interativa: escolha a receita, informe o número de comensais e obtenha instantaneamente quantidades corrigidas e custo real por porção, com opção de exportar em PDF.',
    category: 'Projeto Digital',
    coverImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
    year: '2025',
    tags: ['Interativo', 'Ficha Técnica', 'Custo', 'Web'],
    context: 'Durante o trabalho na cozinha do Diakonissenmutterhaus Aidlingen, construí uma planilha robusta para controle de custos e padronização de receitas. O próximo passo era tornar essa lógica acessível fora do Excel.',
    challenge: 'Traduzir as fórmulas, fatores de correção e margens de segurança da planilha em uma interface limpa, rápida de usar, que não parecesse uma planilha — mas preservasse toda a precisão do modelo original.',
    solution: 'Aplicação Vue 3 + TypeScript com catálogo de ingredientes, três receitas pré-configuradas (Macarrão ao Gorgonzola, Pommes com Schnitzel, Eintopf de Legumes), input de comensais e resultado em tempo real com detalhamento expansível e exportação para PDF.',
    results: 'Ferramenta funcional apresentada como projeto interativo dentro deste portfólio — reduz para segundos uma consulta que antes exigia abrir o Excel e ajustar fórmulas manualmente.',
    gallery: [],
    downloads: [],
  },
  {
    id: 'colecao-de-outono',
    title: 'Coleção de Outono',
    subtitle: 'Receitas sazonais com ingredientes regionais e técnicas contemporâneas',
    description: 'Uma série de doze receitas desenvolvidas a partir de ingredientes de outono disponíveis no sul do Brasil, com foco em técnicas clássicas reinterpretadas com sensibilidade contemporânea.',
    category: 'Desenvolvimento de Receitas',
    coverImage: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80',
    year: '2024',
    tags: ['Sazonal', 'Autoral', 'Técnica Clássica', 'Regional'],
    context: 'Este projeto surgiu da investigação dos ingredientes disponíveis durante o outono no sul do Brasil — cogumelos, abóboras, castanhas, erva-mate e especiarias. A proposta era criar uma linguagem culinária que respeitasse a sazonalidade sem perder a sofisticação técnica.',
    challenge: 'Desenvolver receitas que valorizassem ingredientes regionais e sazonais com uma abordagem técnica rigorosa, documentando cada preparação de forma padronizada e replicável.',
    solution: 'Cada receita foi desenvolvida em três etapas: pesquisa do ingrediente, testes de técnica e finalização estética. Todas foram documentadas em fichas técnicas completas com rendimento, custo por porção, modo de preparo detalhado e pontos críticos de controle.',
    results: 'A coleção resultou em 12 receitas autorais documentadas, com fichas técnicas padronizadas e fotografias editoriais. O projeto foi apresentado como parte da pesquisa de mestrado.',
    gallery: [
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540189549336-e2a3e7fcda76?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    ],
    downloads: [
      { label: 'Fichas Técnicas — Coleção de Outono (PDF)', file: '#' },
      { label: 'Caderno de Receitas Completo (PDF)', file: '#' },
    ],
  },
  {
    id: 'manual-de-fichas-tecnicas',
    title: 'Manual de Fichas Técnicas',
    subtitle: 'Padronização de processos e documentação gastronômica para cozinhas profissionais',
    description: 'Desenvolvimento de um sistema de fichas técnicas padronizadas para otimizar a produção, controlar custos e garantir consistência em ambientes de alimentação coletiva e restaurantes.',
    category: 'Fichas Técnicas',
    coverImage: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
    year: '2024',
    tags: ['Padronização', 'Gestão', 'Documentação', 'Custo'],
    context: 'A ausência de documentação técnica consistente é um dos principais problemas de gestão em cozinhas profissionais. Este projeto foi desenvolvido para um pequeno negócio de alimentação que enfrentava dificuldades com consistência e controle de custo.',
    challenge: 'Criar um sistema de fichas técnicas que fosse ao mesmo tempo completo do ponto de vista técnico e fácil de usar no dia a dia operacional da cozinha.',
    solution: 'Desenvolvimento de template próprio de ficha técnica com campos essenciais (rendimento, per capita, fator de correção, modo de preparo, custo por porção, temperatura de serviço, alergênicos e validade). Cada receita do cardápio foi documentada seguindo o modelo.',
    results: 'Sistema implementado com 28 fichas técnicas completas, redução de desperdício estimada em 18% e melhora significativa na consistência dos pratos.',
    gallery: [
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    ],
    downloads: [
      { label: 'Modelo de Ficha Técnica (PDF editável)', file: '#' },
      { label: 'Manual de Implantação (PDF)', file: '#' },
    ],
  },
  {
    id: 'afeto-a-mesa',
    title: 'Afeto à Mesa',
    subtitle: 'Cardápio temático baseado em memória afetiva e hospitalidade',
    description: 'Criação de um cardápio temático que explora a relação entre alimentação, memória e hospitalidade — uma reflexão gastronômica sobre pertencimento e cuidado.',
    category: 'Criação de Cardápios',
    coverImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
    year: '2023',
    tags: ['Cardápio', 'Afetivo', 'Hospitalidade', 'Autoral'],
    context: 'Inspirado pela pesquisa de mestrado sobre hospitalidade e identidade alimentar, este projeto buscou criar uma experiência gastronômica que dialogasse com a memória sensorial e o sentido de pertencimento.',
    challenge: 'Traduzir conceitos abstratos — afeto, memória, acolhimento — em preparações gastronômicas concretas e tecnicamente executáveis.',
    solution: 'Cada prato foi desenvolvido a partir de narrativas pessoais de memória alimentar, reinterpretadas com técnica contemporânea. O cardápio inclui notas autorais explicando a inspiração de cada criação.',
    results: 'Cardápio com 8 preparações autorais, apresentado em evento de gastronomia e acervado como material de pesquisa acadêmica.',
    gallery: [
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=80',
    ],
    downloads: [
      { label: 'Cardápio Afeto à Mesa (PDF)', file: '#' },
    ],
  },
  {
    id: 'hospitalidade-e-pertencimento',
    title: 'Hospitalidade e Pertencimento',
    subtitle: 'Pesquisa sobre identidade alimentar em contextos de hospitalidade — Mestrado em Turismo e Hotelaria',
    description: 'Pesquisa acadêmica desenvolvida no mestrado em Turismo e Hotelaria, investigando as relações entre alimentação, identidade cultural e experiências de hospitalidade em espaços de acolhimento.',
    category: 'Pesquisa Acadêmica',
    coverImage: 'https://images.unsplash.com/photo-1484723091739-30f299b05355?auto=format&fit=crop&w=900&q=80',
    year: '2023',
    tags: ['Mestrado', 'Pesquisa', 'Hospitalidade', 'Identidade'],
    context: 'A pesquisa foi desenvolvida no âmbito do Programa de Pós-Graduação em Turismo e Hotelaria, com foco nas narrativas de pertencimento construídas por meio da alimentação em diferentes contextos de hospitalidade.',
    challenge: 'Articular a dimensão técnica da gastronomia com a dimensão simbólica da hospitalidade em uma pesquisa qualitativa rigorosa.',
    solution: 'Metodologia qualitativa com entrevistas em profundidade, análise documental e observação participante em diferentes contextos de alimentação e hospitalidade.',
    results: 'Dissertação defendida com conceito máximo. Extrato publicado em anais de evento científico nacional de turismo e gastronomia.',
    gallery: [
      'https://images.unsplash.com/photo-1484723091739-30f299b05355?auto=format&fit=crop&w=1200&q=80',
    ],
    downloads: [
      { label: 'Resumo da Pesquisa (PDF)', file: '#' },
      { label: 'Artigo: Hospitalidade e Identidade Alimentar (PDF)', file: '#' },
    ],
  },
  {
    id: 'mise-en-place-criativa',
    title: 'Mise en Place Criativa',
    subtitle: 'Guia editorial de organização e método para cozinhas criativas',
    description: 'Projeto editorial que traduz o conceito técnico de mise en place em uma metodologia de trabalho criativo — unindo organização, intuição e estética no processo de criação gastronômica.',
    category: 'Produção Gastronômica',
    coverImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a5d303?auto=format&fit=crop&w=900&q=80',
    year: '2023',
    tags: ['Editorial', 'Método', 'Criação', 'Processo'],
    context: 'A mise en place vai além da organização física: é um estado mental, uma postura criativa. Este projeto explora essa dimensão pouco discutida da cozinha profissional.',
    challenge: 'Tornar um conceito técnico e operacional em algo inspirador, visual e útil para profissionais criativos da gastronomia.',
    solution: 'Desenvolvimento de um guia editorial com reflexões, checklists, fichas de planejamento e fotografias editoriais que ilustram o processo criativo na cozinha.',
    results: 'Material distribuído em formato digital para profissionais e estudantes de gastronomia. Feedback muito positivo sobre a abordagem visual e reflexiva.',
    gallery: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a5d303?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    ],
    downloads: [
      { label: 'Guia Mise en Place Criativa (PDF)', file: '#' },
    ],
  },
  {
    id: 'alimentacao-consciente',
    title: 'Alimentação Consciente',
    subtitle: 'Desenvolvimento de receitas funcionais com abordagem sensorial e nutricional integrada',
    description: 'Série de receitas desenvolvidas com foco em ingredientes integrais, técnicas que preservam nutrientes e uma estética visual que valoriza a naturalidade dos alimentos.',
    category: 'Desenvolvimento de Receitas',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    year: '2022',
    tags: ['Funcional', 'Integral', 'Vegetariano', 'Autoral'],
    context: 'A crescente demanda por alimentação mais consciente e nutritiva motivou o desenvolvimento de um repertório de receitas que unissem sabor, técnica e saúde sem abrir mão da estética.',
    challenge: 'Criar preparações genuinamente saborosas e visualmente atraentes com ingredientes integrais e técnicas de baixo processamento.',
    solution: 'Pesquisa de ingredientes funcionais, testes de técnica focados em preservar cor, textura e nutrientes, e desenvolvimento de apresentações editoriais que valorizam a beleza natural dos alimentos.',
    results: 'Coleção de 20 receitas documentadas com fichas técnicas e fotografias, disponíveis para download.',
    gallery: [
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
    ],
    downloads: [
      { label: 'Coleção Alimentação Consciente (PDF)', file: '#' },
    ],
  },
]
