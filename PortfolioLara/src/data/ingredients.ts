/**
 * Catálogo de ingredientes usados pela Calculadora de Receitas.
 *
 * Estrutura espelha a "Planilha de Itens" da planilha original:
 *   - code:   código único (usado pela receita para referência)
 *   - name:   discriminação / nome do ingrediente
 *   - fc:     Fator de Correção (multiplicador de qtde bruta vs. líquida)
 *   - unit:   unidade de medida (kg, L, unid)
 *   - price:  preço unitário em Euros (€), referência Aidlingen / Alemanha 2025
 */

export type IngredientUnit = 'kg' | 'L' | 'unid'

export interface Ingredient {
  code: number
  name: string
  fc: number
  unit: IngredientUnit
  price: number
}

export const ingredients: Ingredient[] = [
  // Massas e farinhas
  { code: 1,  name: 'Farinha de trigo Tipo 405',          fc: 1.00, unit: 'kg',   price: 1.40 },
  { code: 2,  name: 'Farinha de rosca (Semmelbrösel)',    fc: 1.00, unit: 'kg',   price: 3.20 },
  { code: 3,  name: 'Macarrão seco (Spaghetti)',          fc: 1.00, unit: 'kg',   price: 2.60 },

  // Laticínios
  { code: 10, name: 'Leite integral',                     fc: 1.00, unit: 'L',    price: 1.20 },
  { code: 11, name: 'Manteiga',                           fc: 1.00, unit: 'kg',   price: 9.00 },
  { code: 12, name: 'Creme de leite fresco (Sahne)',      fc: 1.00, unit: 'L',    price: 4.20 },
  { code: 13, name: 'Queijo Gorgonzola',                  fc: 1.00, unit: 'kg',   price: 16.50 },
  { code: 14, name: 'Queijo Parmesão ralado',             fc: 1.00, unit: 'kg',   price: 22.00 },
  { code: 15, name: 'Ovos',                               fc: 1.00, unit: 'unid', price: 0.35 },

  // Óleos e gorduras
  { code: 20, name: 'Azeite de oliva extravirgem',        fc: 1.00, unit: 'L',    price: 10.50 },
  { code: 21, name: 'Óleo vegetal (Rapsöl) p/ fritar',    fc: 1.00, unit: 'L',    price: 3.50 },

  // Legumes e verduras
  { code: 30, name: 'Batata inglesa (Kartoffel)',         fc: 1.14, unit: 'kg',   price: 1.50 },
  { code: 31, name: 'Cebola',                             fc: 1.08, unit: 'kg',   price: 1.20 },
  { code: 32, name: 'Alho',                               fc: 1.08, unit: 'kg',   price: 12.00 },
  { code: 33, name: 'Alho-poró (Lauch)',                  fc: 1.41, unit: 'kg',   price: 3.80 },
  { code: 34, name: 'Cenoura (Möhre)',                    fc: 1.10, unit: 'kg',   price: 1.80 },
  { code: 35, name: 'Salsão / Aipo (Sellerie)',           fc: 1.35, unit: 'kg',   price: 2.80 },
  { code: 36, name: 'Batata baroa / Pastinak',            fc: 1.20, unit: 'kg',   price: 3.20 },
  { code: 37, name: 'Abobrinha (Zucchini)',               fc: 1.10, unit: 'kg',   price: 2.40 },
  { code: 38, name: 'Salsinha (maço / Bund)',             fc: 1.00, unit: 'unid', price: 0.80 },
  { code: 39, name: 'Limão siciliano',                    fc: 1.00, unit: 'kg',   price: 3.50 },

  // Carnes
  { code: 50, name: 'Filé suíno p/ Schnitzel',            fc: 1.00, unit: 'kg',   price: 13.50 },

  // Temperos e fundos
  { code: 60, name: 'Sal',                                fc: 1.00, unit: 'kg',   price: 1.20 },
  { code: 61, name: 'Pimenta-do-reino moída',             fc: 1.00, unit: 'kg',   price: 32.00 },
  { code: 62, name: 'Noz-moscada',                        fc: 1.00, unit: 'kg',   price: 58.00 },
  { code: 63, name: 'Fundo de legumes (Gemüsebrühe)',     fc: 1.00, unit: 'L',    price: 1.80 },
]

/** Lookup helper — mimics the VLOOKUP from the original spreadsheet. */
export const ingredientByCode = new Map<number, Ingredient>(
  ingredients.map(i => [i.code, i])
)

export function findIngredient(code: number): Ingredient {
  const ing = ingredientByCode.get(code)
  if (!ing) throw new Error(`Ingrediente com código ${code} não encontrado.`)
  return ing
}
