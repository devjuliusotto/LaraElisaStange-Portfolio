/**
 * As três receitas pré-configuradas usadas pela Calculadora.
 *
 * Cada ingrediente é declarado com a QUANTIDADE LÍQUIDA POR PESSOA.
 * A calculadora multiplica pelo número de comensais e aplica o Fc do
 * ingrediente (consulta em `ingredients.ts`) para obter a qtde bruta
 * — exatamente como na aba "Ficha Técnica" da planilha original.
 */

export interface RecipeItem {
  /** Código do ingrediente (referência à aba Planilha de Itens). */
  code: number
  /** Quantidade líquida por pessoa (na unidade do ingrediente). */
  perPerson: number
  /** Observação opcional (ex: "à gosto", "para fritar"). */
  note?: string
}

export interface MealRecipe {
  id: string
  name: string
  nameDE: string
  subtitle: string
  description: string
  image: string
  time: string
  difficulty: 'Fácil' | 'Médio' | 'Avançado'
  /** Margem de segurança aplicada sobre o custo (ex: 0.05 = 5%). */
  safetyMargin: number
  /** Lista de ingredientes com qtde por pessoa. */
  items: RecipeItem[]
  /** Modo de preparo em passos curtos. */
  steps: string[]
}

export const mealRecipes: MealRecipe[] = [
  {
    id: 'macarrao-gorgonzola',
    name: 'Macarrão ao Molho de Gorgonzola',
    nameDE: 'Spaghetti mit Gorgonzolasoße',
    subtitle: 'Massa seca ao creme de gorgonzola com toque de noz-moscada',
    description:
      'Clássico italiano apreciado na cozinha alemã: spaghetti al dente coberto ' +
      'com molho cremoso de gorgonzola, creme fresco e manteiga, perfumado com ' +
      'noz-moscada e finalizado com salsinha fresca.',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80',
    time: '25 min',
    difficulty: 'Fácil',
    safetyMargin: 0.05,
    items: [
      { code: 3,  perPerson: 0.110, note: 'cozinhar al dente' },
      { code: 13, perPerson: 0.060 },
      { code: 12, perPerson: 0.090 },
      { code: 11, perPerson: 0.012 },
      { code: 31, perPerson: 0.030 },
      { code: 32, perPerson: 0.003 },
      { code: 62, perPerson: 0.0005, note: 'ralada na hora' },
      { code: 60, perPerson: 0.004 },
      { code: 61, perPerson: 0.0004 },
      { code: 38, perPerson: 0.12,   note: 'picada p/ finalizar' },
      { code: 14, perPerson: 0.012,  note: 'p/ servir' },
    ],
    steps: [
      'Cozinhe o spaghetti em água salgada até ficar al dente. Reserve 1 concha da água do cozimento.',
      'Refogue cebola e alho picados na manteiga em fogo médio-baixo até ficarem translúcidos.',
      'Adicione o gorgonzola em pedaços e o creme de leite. Mexa até derreter por completo.',
      'Acrescente noz-moscada ralada, sal e pimenta. Ajuste a textura com a água reservada do macarrão.',
      'Incorpore a massa ao molho, finalize com salsinha picada e parmesão ralado. Sirva imediatamente.',
    ],
  },

  {
    id: 'pommes-schnitzel',
    name: 'Pommes com Schnitzel',
    nameDE: 'Schnitzel mit Pommes Frites',
    subtitle: 'Filé suíno empanado e servido com batatas fritas crocantes',
    description:
      'Prato emblemático da gastronomia alemã: filé de porco bem fininho, empanado ' +
      'em farinha, ovos e farinha de rosca, frito em manteiga clarificada até ficar ' +
      'dourado. Acompanha batatas fritas douradas e um quarto de limão.',
    image:
      'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=1200&q=80',
    time: '40 min',
    difficulty: 'Médio',
    safetyMargin: 0.05,
    items: [
      { code: 50, perPerson: 0.180, note: 'bater entre plásticos até 5mm' },
      { code: 1,  perPerson: 0.030 },
      { code: 15, perPerson: 0.5,   note: 'batidos' },
      { code: 2,  perPerson: 0.060 },
      { code: 30, perPerson: 0.320, note: 'cortadas em bastões' },
      { code: 21, perPerson: 0.120, note: 'para fritar' },
      { code: 11, perPerson: 0.015, note: 'clarificada, p/ finalizar' },
      { code: 39, perPerson: 0.050, note: '¼ para servir' },
      { code: 60, perPerson: 0.005 },
      { code: 61, perPerson: 0.0006 },
    ],
    steps: [
      'Corte as batatas em bastões uniformes, deixe de molho em água gelada por 15 min e seque muito bem.',
      'Pré-frite as batatas em óleo a 140°C por 5 min. Escorra e reserve.',
      'Tempere os filés com sal e pimenta. Passe pela farinha, depois pelo ovo batido e finalmente pela farinha de rosca.',
      'Frite as batatas novamente a 180°C até dourarem. Tempere com sal e reserve aquecidas.',
      'Em frigideira com manteiga clarificada abundante, frite os schnitzel por ~2 min de cada lado até dourar.',
      'Sirva imediatamente com um quarto de limão.',
    ],
  },

  {
    id: 'eintopf-legumes',
    name: 'Eintopf de Legumes',
    nameDE: 'Gemüse-Eintopf',
    subtitle: 'Ensopado alemão com mistura de legumes da estação',
    description:
      'O Eintopf é a definição da cozinha caseira alemã: um prato único em que tudo ' +
      'cozinha junto. Aqui, em versão vegetal, com batata, pastinak, cenoura, ' +
      'alho-poró, aipo e abobrinha em caldo de legumes perfumado com salsinha.',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80',
    time: '55 min',
    difficulty: 'Fácil',
    safetyMargin: 0.05,
    items: [
      { code: 30, perPerson: 0.150 },
      { code: 34, perPerson: 0.080 },
      { code: 33, perPerson: 0.060, note: 'parte branca' },
      { code: 31, perPerson: 0.040 },
      { code: 32, perPerson: 0.004 },
      { code: 35, perPerson: 0.040 },
      { code: 36, perPerson: 0.070 },
      { code: 37, perPerson: 0.070 },
      { code: 63, perPerson: 0.400 },
      { code: 11, perPerson: 0.010 },
      { code: 38, perPerson: 0.15,  note: 'para finalizar' },
      { code: 60, perPerson: 0.004 },
      { code: 61, perPerson: 0.0004 },
    ],
    steps: [
      'Descasque e corte todos os legumes em cubos de tamanho semelhante (~1,5 cm).',
      'Em uma panela grande, refogue cebola, alho, alho-poró e aipo na manteiga por 5 min.',
      'Adicione a batata, pastinak e cenoura. Refogue por mais 3 min.',
      'Cubra com o fundo de legumes. Tempere com sal e pimenta. Cozinhe em fogo baixo por 25 min.',
      'Acrescente a abobrinha nos últimos 8 minutos para não amolecer demais.',
      'Ajuste o tempero, finalize com salsinha picada e sirva bem quente, com pão rústico ao lado.',
    ],
  },
]

export function findRecipe(id: string): MealRecipe | undefined {
  return mealRecipes.find(r => r.id === id)
}
