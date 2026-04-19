/**
 * Lógica de cálculo da Ficha Técnica — espelha fielmente as fórmulas
 * da planilha original (aba "Ficha Técnica").
 *
 * Para cada ingrediente:
 *   qtdeBruta   = qtdeLíquida × Fc
 *   custoTotal  = qtdeBruta × preçoUnitário
 *
 * Para a receita:
 *   custoInsumos = Σ custoTotal
 *   custoFinal   = custoInsumos × (1 + margemSegurança)
 *   custoPessoa  = custoFinal / nº de pessoas
 */

import { findIngredient, type Ingredient } from '../data/ingredients'
import type { MealRecipe } from '../data/mealRecipes'

export interface CalculatedItem {
  ingredient: Ingredient
  qtdeLiquida: number
  qtdeBruta: number
  custoTotal: number
  percentCusto: number
  note?: string
}

export interface CalculatedRecipe {
  recipe: MealRecipe
  people: number
  items: CalculatedItem[]
  custoInsumos: number
  custoFinal: number
  custoPorPessoa: number
  margemSegurancaValor: number
}

/** Calcula a ficha técnica completa para um nº de comensais. */
export function calculateRecipe(
  recipe: MealRecipe,
  people: number
): CalculatedRecipe {
  const safePeople = Math.max(1, Math.floor(people))

  // 1) Por ingrediente
  const rawItems = recipe.items.map(item => {
    const ingredient = findIngredient(item.code)
    const qtdeLiquida = item.perPerson * safePeople
    const qtdeBruta = qtdeLiquida * ingredient.fc
    const custoTotal = qtdeBruta * ingredient.price
    return {
      ingredient,
      qtdeLiquida,
      qtdeBruta,
      custoTotal,
      percentCusto: 0, // calculado no passo 2
      note: item.note,
    } as CalculatedItem
  })

  // 2) Totais
  const custoInsumos = rawItems.reduce((acc, i) => acc + i.custoTotal, 0)
  const margemSegurancaValor = custoInsumos * recipe.safetyMargin
  const custoFinal = custoInsumos + margemSegurancaValor
  const custoPorPessoa = custoFinal / safePeople

  // 3) % de custo por ingrediente (sobre o custo de insumos)
  const items = rawItems.map(i => ({
    ...i,
    percentCusto: custoInsumos > 0 ? (i.custoTotal / custoInsumos) * 100 : 0,
  }))

  return {
    recipe,
    people: safePeople,
    items,
    custoInsumos,
    custoFinal,
    custoPorPessoa,
    margemSegurancaValor,
  }
}

// ───────────────────────────────────────────────
// Formatters
// ───────────────────────────────────────────────

const euroFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatEuro(value: number): string {
  return euroFormatter.format(value)
}

/** Formata uma quantidade respeitando a unidade. Converte kg/L pequenos para g/ml. */
export function formatQty(value: number, unit: 'kg' | 'L' | 'unid'): string {
  if (unit === 'unid') {
    // arredonda para 0.5 mais próximo
    const rounded = Math.round(value * 2) / 2
    return `${rounded.toLocaleString('de-DE', { maximumFractionDigits: 1 })} un.`
  }
  if (value < 1) {
    const small = unit === 'kg' ? value * 1000 : value * 1000
    const smallUnit = unit === 'kg' ? 'g' : 'ml'
    return `${small.toLocaleString('de-DE', { maximumFractionDigits: 0 })} ${smallUnit}`
  }
  return `${value.toLocaleString('de-DE', { maximumFractionDigits: 3 })} ${unit}`
}

export function formatPercent(value: number): string {
  return `${value.toLocaleString('de-DE', { maximumFractionDigits: 1 })}%`
}
