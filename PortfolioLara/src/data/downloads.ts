export interface Download {
  id: string
  title: string
  description: string
  category: string
  format: string
  file: string
}

export const downloadCategories = [
  'Todos',
  'Fichas Técnicas',
  'Receitas',
  'Pesquisa',
  'Manuais',
  'Cardápios',
]

export const downloads: Download[] = [
  {
    id: 'ft-ravioli',
    title: 'Ficha Técnica — Ravioli de Abóbora com Manteiga de Sálvia',
    description: 'Ficha técnica completa com rendimento, per capita, fator de correção, modo de preparo e custo por porção.',
    category: 'Fichas Técnicas',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'ft-risoto',
    title: 'Ficha Técnica — Risoto de Cogumelos Selvagens',
    description: 'Documentação técnica detalhada com ingredientes, quantidades, técnicas e pontos críticos de controle.',
    category: 'Fichas Técnicas',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'ft-colecao-outono',
    title: 'Fichas Técnicas — Coleção de Outono (completo)',
    description: 'Compilação com as 12 fichas técnicas da Coleção de Outono, padronizadas e prontas para uso em cozinha profissional.',
    category: 'Fichas Técnicas',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'rec-granola',
    title: 'Receita — Granola Artesanal de Mel e Castanhas',
    description: 'Receita detalhada com proporções, técnica de tostagem e variações sazonais.',
    category: 'Receitas',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'rec-bolo-cenoura',
    title: 'Receita — Bolo de Cenoura com Especiarias e Ganache',
    description: 'Receita autoral com todas as especificações de ingredientes, temperaturas e acabamento.',
    category: 'Receitas',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'rec-pao-levain',
    title: 'Receita — Pão de Fermentação Natural com Levain',
    description: 'Processo completo de panificação artesanal, do cultivo do levain ao forno.',
    category: 'Receitas',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'manual-padronizacao',
    title: 'Manual de Padronização de Processos',
    description: 'Guia completo de implementação de fichas técnicas e padronização de produção para cozinhas profissionais.',
    category: 'Manuais',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'guia-mise-en-place',
    title: 'Guia — Mise en Place Criativa',
    description: 'Material editorial sobre organização, método e processo criativo na gastronomia.',
    category: 'Manuais',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'cardapio-afeto',
    title: 'Cardápio — Afeto à Mesa',
    description: 'Cardápio temático completo com notas autorais, fichas e conceitos por prato.',
    category: 'Cardápios',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'resumo-pesquisa',
    title: 'Resumo — Hospitalidade e Pertencimento',
    description: 'Extrato da dissertação de mestrado sobre identidade alimentar e hospitalidade.',
    category: 'Pesquisa',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'artigo-hospitalidade',
    title: 'Artigo — Hospitalidade e Identidade Alimentar',
    description: 'Artigo publicado em anais de evento científico sobre alimentação, turismo e hospitalidade.',
    category: 'Pesquisa',
    format: 'PDF',
    file: '#',
  },
  {
    id: 'modelo-ficha-tecnica',
    title: 'Modelo de Ficha Técnica (editável)',
    description: 'Template de ficha técnica profissional para uso em cozinhas e projetos gastronômicos.',
    category: 'Manuais',
    format: 'PDF',
    file: '#',
  },
]
