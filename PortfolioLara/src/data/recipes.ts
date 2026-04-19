export interface Recipe {
  id: string
  name: string
  concept: string
  image: string
  tags: string[]
  downloadUrl?: string
  featured?: boolean
}

export const recipes: Recipe[] = [
  {
    id: 'ravioli-de-abobora',
    name: 'Ravioli de Abóbora',
    concept: 'Massa fresca artesanal recheada com abóbora assada, ricota e noz-moscada, finalizada com manteiga de sálvia e parmesão envelhecido.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a5d303?auto=format&fit=crop&w=800&q=80',
    tags: ['Massa Fresca', 'Vegetariano', 'Autoral'],
    downloadUrl: '#',
    featured: true,
  },
  {
    id: 'risoto-de-cogumelos',
    name: 'Risoto de Cogumelos Selvagens',
    concept: 'Arroz arbóreo cozido lentamente em caldo de cogumelos, finalizado com shiitake, shimeji e portobello salteados, manteiga gelada e trufa.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    tags: ['Clássico', 'Vegetariano', 'Técnica'],
    downloadUrl: '#',
    featured: true,
  },
  {
    id: 'bolo-de-cenoura-especiarias',
    name: 'Bolo de Cenoura com Especiarias',
    concept: 'Bolo úmido de cenoura com cardamomo, canela e gengibre fresco, coberto com ganache de chocolate amargo e flor de sal.',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80',
    tags: ['Confeitaria', 'Autoral', 'Afetivo'],
    downloadUrl: '#',
    featured: true,
  },
  {
    id: 'granola-artesanal',
    name: 'Granola Artesanal de Mel e Castanhas',
    concept: 'Flocos de aveia tostados lentamente com mel de flores silvestres, castanhas-do-brasil, amêndoas e coco ralado torrado.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    tags: ['Sem Glúten', 'Funcional', 'Café da Manhã'],
    downloadUrl: '#',
  },
  {
    id: 'creme-brulee-lavanda',
    name: 'Crème Brûlée de Lavanda',
    concept: 'Creme clássico francês infusionado com lavanda provençal, coberto com fina crosta de açúcar caramelizado e flor de lavanda seca.',
    image: 'https://images.unsplash.com/photo-1540189549336-e2a3e7fcda76?auto=format&fit=crop&w=800&q=80',
    tags: ['Confeitaria', 'Clássico', 'Técnica'],
    downloadUrl: '#',
  },
  {
    id: 'salada-de-graos',
    name: 'Salada de Grãos com Vinagrete de Laranja',
    concept: 'Grão-de-bico, lentilha puy e quinoa com rúcula selvagem, romã e vinagrete de laranja siciliana com azeite extravirgem.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetariano', 'Funcional', 'Sem Glúten'],
    downloadUrl: '#',
  },
  {
    id: 'pao-de-fermentacao-natural',
    name: 'Pão de Fermentação Natural',
    concept: 'Pão artesanal de longa fermentação com levain maduro, farinha de trigo integral e gergelim preto, assado em dutch oven.',
    image: 'https://images.unsplash.com/photo-1484723091739-30f299b05355?auto=format&fit=crop&w=800&q=80',
    tags: ['Panificação', 'Artesanal', 'Fermentação'],
    downloadUrl: '#',
  },
  {
    id: 'torta-rustica-de-legumes',
    name: 'Torta Rústica de Legumes Assados',
    concept: 'Massa amanteigada com azeite de oliva, recheada com legumes assados da estação, queijo de cabra e ervas frescas.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetariano', 'Sazonal', 'Rústico'],
    downloadUrl: '#',
  },
]
