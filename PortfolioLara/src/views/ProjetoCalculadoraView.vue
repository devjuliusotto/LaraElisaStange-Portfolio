<script setup lang="ts">
import { ref, computed } from 'vue'
import FadeIn from '../components/FadeIn.vue'
import { mealRecipes } from '../data/mealRecipes'
import {
  calculateRecipe,
  formatEuro,
  formatQty,
  formatPercent,
} from '../utils/recipeCalc'

// ─── Estado ─────────────────────────────────────────────
const selectedId = ref<string>(mealRecipes[0].id)
const people = ref<number>(4)
const showIngredients = ref<boolean>(true)
const showSteps = ref<boolean>(false)

const selected = computed(
  () => mealRecipes.find(r => r.id === selectedId.value) ?? mealRecipes[0]
)

const result = computed(() => calculateRecipe(selected.value, people.value))

// ─── Ações ──────────────────────────────────────────────
function selectRecipe(id: string) {
  selectedId.value = id
  // Reset collapses para dar sensação de "recalculado"
  showIngredients.value = true
  showSteps.value = false
}
function incPeople() { if (people.value < 99) people.value++ }
function decPeople() { if (people.value > 1) people.value-- }

function exportPDF() {
  // Abre o diálogo nativo de impressão → "Salvar como PDF"
  window.print()
}

const today = new Date().toLocaleDateString('de-DE')
</script>

<template>
  <div class="calc-page">
    <!-- HERO ─────────────────────────────────────────── -->
    <section class="calc-hero no-print">
      <div class="calc-hero-img">
        <img
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80"
          alt="Cozinha em preparo"
          class="img-cover"
        />
        <div class="calc-hero-overlay"></div>
      </div>
      <div class="container calc-hero-content">
        <FadeIn>
          <p class="section-label" style="color: rgba(247,245,242,0.7);">
            Projeto interativo
          </p>
          <h1 class="calc-hero-title">Calculadora de Receitas</h1>
          <p class="calc-hero-sub">
            Ficha técnica digital baseada na metodologia usada na cozinha do
            Diakonissenmutterhaus Aidlingen — escolha uma receita, informe o
            número de comensais e obtenha instantaneamente quantidades
            corrigidas e custo por pessoa.
          </p>
          <div class="calc-hero-tags">
            <span class="tag" style="color: rgba(247,245,242,0.85); border-color: rgba(247,245,242,0.3);">Custo por porção</span>
            <span class="tag" style="color: rgba(247,245,242,0.85); border-color: rgba(247,245,242,0.3);">Fator de correção</span>
            <span class="tag" style="color: rgba(247,245,242,0.85); border-color: rgba(247,245,242,0.3);">Ficha técnica</span>
          </div>
        </FadeIn>
      </div>
    </section>

    <!-- CONTEXTO ─────────────────────────────────────── -->
    <section class="section-pad no-print" style="background: var(--c-off-white);">
      <div class="container-sm">
        <FadeIn>
          <p class="section-label">Sobre o projeto</p>
          <p class="t-body calc-intro">
            Este projeto transforma em ferramenta interativa uma
            <strong>planilha de fichas técnicas</strong> com catálogo de
            ingredientes, fator de correção (Fc), cálculo de custo bruto por
            ingrediente e margem de segurança. A mesma lógica que antes vivia
            em células de Excel agora acontece em tempo real, em qualquer
            navegador — com possibilidade de exportação em PDF para
            documentação.
          </p>
        </FadeIn>
      </div>
    </section>

    <!-- CALCULADORA ──────────────────────────────────── -->
    <section class="calc-main no-print" style="background: var(--c-beige);">
      <div class="container">

        <!-- Seleção de receita -->
        <FadeIn>
          <p class="section-label" style="justify-content: center;">1 · Escolha a receita</p>
        </FadeIn>

        <div class="recipe-picker">
          <FadeIn
            v-for="(r, i) in mealRecipes"
            :key="r.id"
            :delay="i * 80"
          >
            <button
              class="recipe-pick-card"
              :class="{ 'is-active': selectedId === r.id }"
              @click="selectRecipe(r.id)"
            >
              <div class="pick-img img-wrap">
                <img :src="r.image" :alt="r.name" class="img-cover" />
                <span class="pick-check" v-if="selectedId === r.id">✓</span>
              </div>
              <div class="pick-body">
                <p class="t-label pick-cat">{{ r.difficulty }} · {{ r.time }}</p>
                <h3 class="t-h3 pick-name">{{ r.name }}</h3>
                <p class="pick-de">{{ r.nameDE }}</p>
                <p class="t-body-sm pick-sub">{{ r.subtitle }}</p>
              </div>
            </button>
          </FadeIn>
        </div>

        <!-- Input de pessoas -->
        <div class="people-row">
          <div class="people-label">
            <p class="section-label" style="margin-bottom: 0;">2 · Número de comensais</p>
          </div>
          <div class="people-input">
            <button class="people-btn" @click="decPeople" :disabled="people <= 1" aria-label="Diminuir">−</button>
            <input
              type="number"
              v-model.number="people"
              min="1"
              max="99"
              class="people-field"
              aria-label="Número de pessoas"
            />
            <button class="people-btn" @click="incPeople" :disabled="people >= 99" aria-label="Aumentar">+</button>
            <span class="people-suffix t-body-sm">{{ people === 1 ? 'pessoa' : 'pessoas' }}</span>
          </div>
        </div>

        <!-- Painel de resultado -->
        <div class="result-panel">
          <div class="result-header">
            <div>
              <p class="t-label result-tag">Resultado</p>
              <h2 class="t-h2 result-title">{{ selected.name }}</h2>
              <p class="result-de">{{ selected.nameDE }} · para {{ result.people }} {{ result.people === 1 ? 'pessoa' : 'pessoas' }}</p>
            </div>
            <button class="btn-export" @click="exportPDF">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <polyline points="9 15 12 18 15 15"/>
              </svg>
              Exportar Ficha Técnica (PDF)
            </button>
          </div>

          <div class="kpi-grid">
            <div class="kpi">
              <p class="t-label kpi-label">Custo total</p>
              <p class="kpi-value">{{ formatEuro(result.custoFinal) }}</p>
              <p class="kpi-hint">Insumos + {{ (selected.safetyMargin * 100).toFixed(0) }}% margem</p>
            </div>
            <div class="kpi kpi-highlight">
              <p class="t-label kpi-label">Custo por pessoa</p>
              <p class="kpi-value">{{ formatEuro(result.custoPorPessoa) }}</p>
              <p class="kpi-hint">Preço real por porção</p>
            </div>
            <div class="kpi">
              <p class="t-label kpi-label">Tempo de preparo</p>
              <p class="kpi-value">{{ selected.time }}</p>
              <p class="kpi-hint">Dificuldade {{ selected.difficulty.toLowerCase() }}</p>
            </div>
            <div class="kpi">
              <p class="t-label kpi-label">Ingredientes</p>
              <p class="kpi-value">{{ result.items.length }}</p>
              <p class="kpi-hint">Itens distintos</p>
            </div>
          </div>

          <!-- Ingredientes (expansível) -->
          <details class="disclosure" :open="showIngredients" @toggle="(e: any) => showIngredients = e.target.open">
            <summary class="disclosure-head">
              <span class="t-label">Ingredientes e custos</span>
              <span class="disclosure-icon">{{ showIngredients ? '−' : '+' }}</span>
            </summary>
            <div class="disclosure-body">
              <div class="ing-table-wrap">
                <table class="ing-table">
                  <thead>
                    <tr>
                      <th>Ingrediente</th>
                      <th class="num">Qtde. líquida</th>
                      <th class="num">Fc</th>
                      <th class="num">Qtde. bruta</th>
                      <th class="num">€/unid</th>
                      <th class="num">Custo</th>
                      <th class="num">% custo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in result.items" :key="item.ingredient.code">
                      <td>
                        <span class="ing-name">{{ item.ingredient.name }}</span>
                        <span v-if="item.note" class="ing-note">{{ item.note }}</span>
                      </td>
                      <td class="num">{{ formatQty(item.qtdeLiquida, item.ingredient.unit) }}</td>
                      <td class="num">{{ item.ingredient.fc.toFixed(2) }}</td>
                      <td class="num">{{ formatQty(item.qtdeBruta, item.ingredient.unit) }}</td>
                      <td class="num">{{ formatEuro(item.ingredient.price) }}/{{ item.ingredient.unit }}</td>
                      <td class="num">{{ formatEuro(item.custoTotal) }}</td>
                      <td class="num">{{ formatPercent(item.percentCusto) }}</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="5" class="foot-label">Custo total dos insumos</td>
                      <td class="num">{{ formatEuro(result.custoInsumos) }}</td>
                      <td></td>
                    </tr>
                    <tr>
                      <td colspan="5" class="foot-label">Margem de segurança ({{ (selected.safetyMargin * 100).toFixed(0) }}%)</td>
                      <td class="num">{{ formatEuro(result.margemSegurancaValor) }}</td>
                      <td></td>
                    </tr>
                    <tr class="foot-total">
                      <td colspan="5" class="foot-label">Custo final</td>
                      <td class="num">{{ formatEuro(result.custoFinal) }}</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </details>

          <!-- Modo de preparo (expansível) -->
          <details class="disclosure" :open="showSteps" @toggle="(e: any) => showSteps = e.target.open">
            <summary class="disclosure-head">
              <span class="t-label">Modo de preparo</span>
              <span class="disclosure-icon">{{ showSteps ? '−' : '+' }}</span>
            </summary>
            <div class="disclosure-body">
              <ol class="steps">
                <li v-for="(step, i) in selected.steps" :key="i">
                  <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
                  <span class="step-text">{{ step }}</span>
                </li>
              </ol>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- COMO FUNCIONA / METODOLOGIA ─────────────── -->
    <section class="section-pad no-print" style="background: var(--c-off-white);">
      <div class="container-sm">
        <FadeIn>
          <p class="section-label">Metodologia</p>
          <h2 class="t-h2" style="margin-bottom: 2rem;">Como os números são calculados</h2>
        </FadeIn>

        <div class="method-grid">
          <FadeIn :delay="80">
            <div class="method-block">
              <p class="method-eq">Qtde. bruta = Qtde. líquida × Fc</p>
              <p class="t-body-sm method-desc">
                O Fator de Correção (Fc) compensa perdas de limpeza e
                descarte de cada ingrediente, garantindo que você compre o
                suficiente para obter o rendimento planejado.
              </p>
            </div>
          </FadeIn>
          <FadeIn :delay="160">
            <div class="method-block">
              <p class="method-eq">Custo = Qtde. bruta × Preço unit.</p>
              <p class="t-body-sm method-desc">
                O custo real considera o que foi comprado — não apenas o que
                foi para o prato. Os preços unitários em € são mantidos no
                catálogo de ingredientes.
              </p>
            </div>
          </FadeIn>
          <FadeIn :delay="240">
            <div class="method-block">
              <p class="method-eq">Custo final = Insumos × (1 + 5%)</p>
              <p class="t-body-sm method-desc">
                Uma margem de segurança de 5% é aplicada sobre o custo dos
                insumos, absorvendo variações de preço e pequenos ajustes de
                rendimento no dia a dia da cozinha.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <!-- CTA PROJETOS ─────────────────────────────── -->
    <section class="section-pad no-print" style="background: var(--c-sage-light);">
      <div class="container-sm" style="text-align: center;">
        <FadeIn>
          <p class="section-label" style="justify-content: center;">Outros projetos</p>
          <h2 class="t-h2" style="margin-bottom: 1rem;">Explore o portfólio</h2>
          <p class="t-body" style="color: var(--c-olive-brown); margin-bottom: 2.5rem;">
            Veja os demais projetos de desenvolvimento de receitas, fichas
            técnicas e pesquisa acadêmica.
          </p>
          <RouterLink to="/projetos" class="btn btn-outline">Ver todos os projetos</RouterLink>
        </FadeIn>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         LAYOUT PARA IMPRESSÃO / PDF
         Oculto na tela, visível apenas em @media print
         ═══════════════════════════════════════════════ -->
    <div class="print-sheet">
      <header class="p-head">
        <div>
          <p class="p-label">Ficha Técnica de Receita</p>
          <h1 class="p-title">{{ selected.name }}</h1>
          <p class="p-sub">{{ selected.nameDE }}</p>
        </div>
        <div class="p-meta">
          <p><strong>Data:</strong> {{ today }}</p>
          <p><strong>Comensais:</strong> {{ result.people }}</p>
          <p><strong>Tempo:</strong> {{ selected.time }}</p>
          <p><strong>Dificuldade:</strong> {{ selected.difficulty }}</p>
        </div>
      </header>

      <section class="p-section">
        <h2 class="p-h2">Ingredientes e custos</h2>
        <table class="p-table">
          <thead>
            <tr>
              <th>Cód.</th>
              <th>Ingrediente</th>
              <th class="num">Qtde.<br>líquida</th>
              <th class="num">Fc</th>
              <th class="num">Qtde.<br>bruta</th>
              <th class="num">Preço<br>unit.</th>
              <th class="num">Custo</th>
              <th class="num">% custo</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in result.items" :key="item.ingredient.code">
              <td>{{ item.ingredient.code }}</td>
              <td>
                {{ item.ingredient.name }}
                <em v-if="item.note" class="p-note"> ({{ item.note }})</em>
              </td>
              <td class="num">{{ formatQty(item.qtdeLiquida, item.ingredient.unit) }}</td>
              <td class="num">{{ item.ingredient.fc.toFixed(2) }}</td>
              <td class="num">{{ formatQty(item.qtdeBruta, item.ingredient.unit) }}</td>
              <td class="num">{{ formatEuro(item.ingredient.price) }}/{{ item.ingredient.unit }}</td>
              <td class="num">{{ formatEuro(item.custoTotal) }}</td>
              <td class="num">{{ formatPercent(item.percentCusto) }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="p-section p-totals">
        <table class="p-table p-total-table">
          <tbody>
            <tr>
              <td>Custo total dos insumos</td>
              <td class="num">{{ formatEuro(result.custoInsumos) }}</td>
            </tr>
            <tr>
              <td>Margem de segurança ({{ (selected.safetyMargin * 100).toFixed(0) }}%)</td>
              <td class="num">{{ formatEuro(result.margemSegurancaValor) }}</td>
            </tr>
            <tr class="p-total-row">
              <td><strong>Custo final</strong></td>
              <td class="num"><strong>{{ formatEuro(result.custoFinal) }}</strong></td>
            </tr>
            <tr class="p-total-row">
              <td><strong>Custo por pessoa</strong></td>
              <td class="num"><strong>{{ formatEuro(result.custoPorPessoa) }}</strong></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="p-section">
        <h2 class="p-h2">Modo de preparo</h2>
        <ol class="p-steps">
          <li v-for="(step, i) in selected.steps" :key="i">{{ step }}</li>
        </ol>
      </section>

      <footer class="p-foot">
        <p>Gerado pela Calculadora de Receitas · Portfólio Lara Elisa Stange</p>
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* ─── Hero ─────────────────────────────────────── */
.calc-hero {
  position: relative;
  height: clamp(360px, 55vh, 560px);
  display: flex;
  align-items: flex-end;
}
.calc-hero-img { position: absolute; inset: 0; }
.calc-hero-img img { width: 100%; height: 100%; object-fit: cover; }
.calc-hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(90, 62, 43, 0.78) 0%, rgba(90, 62, 43, 0.15) 65%);
}
.calc-hero-content {
  position: relative; z-index: 1;
  padding-bottom: clamp(2.5rem, 5vw, 4.5rem);
}
.calc-hero-title {
  font-family: var(--f-heading);
  font-size: clamp(2.4rem, 5vw, 4.2rem);
  font-weight: 300;
  color: var(--c-off-white);
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 0.75rem;
}
.calc-hero-sub {
  font-size: 1rem;
  font-weight: 300;
  color: rgba(247, 245, 242, 0.82);
  max-width: 680px;
  margin-bottom: 1.25rem;
  line-height: 1.7;
}
.calc-hero-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }

/* ─── Intro ────────────────────────────────────── */
.calc-intro {
  font-size: 1.05rem;
  line-height: 1.85;
  color: var(--c-olive-brown);
}

/* ─── Calc section ─────────────────────────────── */
.calc-main { padding-block: clamp(5rem, 10vw, 9rem); }

/* ─── Recipe picker ────────────────────────────── */
.recipe-picker {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.25rem, 2.5vw, 2rem);
  margin-top: 2rem;
  margin-bottom: 3.5rem;
}
.recipe-pick-card {
  text-align: left;
  background: var(--c-off-white);
  border: 1px solid rgba(90, 62, 43, 0.10);
  border-radius: 3px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s var(--ease-p);
  padding: 0;
  display: flex;
  flex-direction: column;
}
.recipe-pick-card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(90, 62, 43, 0.09); }
.recipe-pick-card.is-active {
  border-color: var(--c-terracotta);
  box-shadow: 0 14px 32px rgba(198, 93, 58, 0.16);
  transform: translateY(-3px);
}
.pick-img { aspect-ratio: 16/10; position: relative; }
.pick-check {
  position: absolute;
  top: 0.75rem; right: 0.75rem;
  width: 28px; height: 28px;
  background: var(--c-terracotta);
  color: var(--c-off-white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
}
.pick-body { padding: 1.1rem 1.25rem 1.4rem; }
.pick-cat { color: var(--c-terracotta); margin-bottom: 0.5rem; }
.pick-name { color: var(--c-brown); margin-bottom: 0.25rem; font-size: 1.25rem; }
.pick-de {
  font-family: var(--f-heading);
  font-style: italic;
  color: var(--c-olive-brown);
  font-size: 0.9rem;
  margin-bottom: 0.6rem;
}
.pick-sub { color: var(--c-olive-brown); }

/* ─── People input ─────────────────────────────── */
.people-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 1.5rem 0;
  border-top: 1px solid rgba(90, 62, 43, 0.15);
  border-bottom: 1px solid rgba(90, 62, 43, 0.15);
  margin-bottom: 2.5rem;
}
.people-input {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.people-btn {
  width: 42px; height: 42px;
  border: 1px solid rgba(90, 62, 43, 0.3);
  background: var(--c-off-white);
  color: var(--c-brown);
  font-size: 1.4rem;
  font-weight: 300;
  border-radius: 2px;
  transition: all 0.25s;
}
.people-btn:hover:not(:disabled) { background: var(--c-brown); color: var(--c-off-white); border-color: var(--c-brown); }
.people-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.people-field {
  width: 72px;
  height: 42px;
  text-align: center;
  border: 1px solid rgba(90, 62, 43, 0.3);
  background: var(--c-off-white);
  color: var(--c-brown);
  font-family: var(--f-heading);
  font-size: 1.4rem;
  border-radius: 2px;
  -moz-appearance: textfield;
}
.people-field::-webkit-outer-spin-button,
.people-field::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.people-suffix { color: var(--c-olive-brown); margin-left: 0.5rem; }

/* ─── Result panel ─────────────────────────────── */
.result-panel {
  background: var(--c-off-white);
  border-radius: 3px;
  padding: clamp(1.75rem, 3vw, 2.75rem);
  box-shadow: 0 14px 38px rgba(90, 62, 43, 0.08);
}
.result-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-bottom: 1.75rem;
  margin-bottom: 1.75rem;
  border-bottom: 1px solid rgba(90, 62, 43, 0.10);
}
.result-tag { color: var(--c-terracotta); margin-bottom: 0.4rem; }
.result-title { color: var(--c-brown); margin-bottom: 0.3rem; }
.result-de {
  font-family: var(--f-heading);
  font-style: italic;
  color: var(--c-olive-brown);
  font-size: 0.95rem;
}

.btn-export {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  background: var(--c-dark-green);
  color: var(--c-off-white);
  padding: 0.7rem 1.35rem;
  border-radius: 2px;
  font-family: var(--f-body);
  font-size: 0.82rem;
  letter-spacing: 0.06em;
  transition: all 0.3s var(--ease-p);
  flex-shrink: 0;
}
.btn-export:hover { background: var(--c-brown); transform: translateY(-1px); }

/* ─── KPI grid ─────────────────────────────────── */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}
.kpi {
  padding: 1.2rem 1.25rem;
  background: var(--c-white-soft);
  border-radius: 2px;
  border-left: 2px solid rgba(90, 62, 43, 0.12);
}
.kpi-highlight {
  background: var(--c-sage-light);
  border-left-color: var(--c-terracotta);
}
.kpi-label { color: var(--c-olive-brown); margin-bottom: 0.55rem; }
.kpi-value {
  font-family: var(--f-heading);
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  font-weight: 400;
  color: var(--c-brown);
  line-height: 1.1;
  margin-bottom: 0.3rem;
}
.kpi-highlight .kpi-value { color: var(--c-terracotta); }
.kpi-hint {
  font-size: 0.72rem;
  color: var(--c-olive-brown);
  font-weight: 300;
}

/* ─── Disclosures ──────────────────────────────── */
.disclosure {
  border-top: 1px solid rgba(90, 62, 43, 0.12);
  padding: 1.25rem 0;
}
.disclosure:last-child { border-bottom: 1px solid rgba(90, 62, 43, 0.12); }
.disclosure-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  list-style: none;
  padding-block: 0.25rem;
}
.disclosure-head::-webkit-details-marker { display: none; }
.disclosure-head .t-label { color: var(--c-brown); }
.disclosure-icon {
  font-family: var(--f-heading);
  font-size: 1.3rem;
  font-weight: 300;
  color: var(--c-olive);
  width: 24px;
  text-align: center;
}
.disclosure-body { padding-top: 1.25rem; }

/* ─── Ingredient table ────────────────────────── */
.ing-table-wrap { overflow-x: auto; }
.ing-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}
.ing-table th {
  font-family: var(--f-label);
  font-weight: 400;
  font-size: 0.66rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--c-olive-brown);
  text-align: left;
  padding: 0.75rem 0.65rem;
  border-bottom: 1px solid rgba(90, 62, 43, 0.2);
}
.ing-table td {
  padding: 0.7rem 0.65rem;
  border-bottom: 1px solid rgba(90, 62, 43, 0.07);
  color: var(--c-brown);
  font-weight: 300;
}
.ing-table th.num, .ing-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
.ing-table tbody tr:hover { background: rgba(230, 213, 195, 0.3); }
.ing-name { font-weight: 400; }
.ing-note {
  display: block;
  font-size: 0.72rem;
  font-style: italic;
  color: var(--c-olive-brown);
  margin-top: 0.15rem;
}
.ing-table tfoot td {
  padding-top: 0.9rem;
  padding-bottom: 0.5rem;
  border-bottom: none;
  font-size: 0.85rem;
}
.foot-label { text-align: right !important; color: var(--c-olive-brown); font-weight: 400; }
.ing-table tfoot .foot-total td {
  border-top: 1px solid rgba(90, 62, 43, 0.4);
  padding-top: 0.85rem;
  color: var(--c-terracotta);
  font-weight: 500;
  font-size: 0.95rem;
}

/* ─── Steps ────────────────────────────────────── */
.steps { display: flex; flex-direction: column; gap: 1.1rem; }
.steps li {
  display: grid;
  grid-template-columns: 42px 1fr;
  gap: 1rem;
  align-items: baseline;
}
.step-num {
  font-family: var(--f-heading);
  font-size: 1.25rem;
  color: var(--c-terracotta);
  font-weight: 500;
}
.step-text { color: var(--c-brown); line-height: 1.7; }

/* ─── Method ───────────────────────────────────── */
.method-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
.method-block { padding-top: 1.5rem; border-top: 2px solid var(--c-olive); }
.method-eq {
  font-family: var(--f-label);
  font-size: 0.85rem;
  color: var(--c-brown);
  margin-bottom: 1rem;
  padding: 0.6rem 0.75rem;
  background: var(--c-sage-light);
  border-radius: 2px;
  letter-spacing: 0.02em;
}
.method-desc { color: var(--c-olive-brown); line-height: 1.75; }

/* ─── Responsive ───────────────────────────────── */
@media (max-width: 900px) {
  .recipe-picker { grid-template-columns: 1fr; }
  .kpi-grid { grid-template-columns: repeat(2, 1fr); }
  .method-grid { grid-template-columns: 1fr; gap: 1.25rem; }
  .result-header { flex-direction: column; }
  .btn-export { width: 100%; justify-content: center; }
}
@media (max-width: 560px) {
  .kpi-grid { grid-template-columns: 1fr; }
  .ing-table { font-size: 0.78rem; }
}

/* ═══════════════════════════════════════════════
   IMPRESSÃO / PDF
   ═══════════════════════════════════════════════ */

/* Oculta layout de impressão na tela, mostra só no print */
.print-sheet { display: none; }

@media print {
  @page { size: A4; margin: 16mm 14mm; }

  /* Esconde tudo que é navegação/UI na hora de imprimir */
  :global(body) { background: white !important; color: black !important; }
  :global(.site-header),
  :global(header),
  :global(footer),
  :global(.no-print),
  .no-print { display: none !important; }
  :global(main) { padding-top: 0 !important; }

  .print-sheet {
    display: block;
    color: #222;
    font-family: 'DM Sans', Arial, sans-serif;
    font-size: 10pt;
    line-height: 1.45;
  }

  /* Cabeçalho */
  .p-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 1.5pt solid #222;
    padding-bottom: 10pt;
    margin-bottom: 16pt;
  }
  .p-label {
    font-size: 8pt;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 4pt;
  }
  .p-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 22pt;
    font-weight: 500;
    color: #222;
    line-height: 1.1;
    margin-bottom: 4pt;
  }
  .p-sub {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic;
    font-size: 11pt;
    color: #555;
  }
  .p-meta { text-align: right; font-size: 9pt; line-height: 1.55; color: #444; }
  .p-meta p { margin: 0; }

  /* Seções */
  .p-section { margin-bottom: 14pt; page-break-inside: avoid; }
  .p-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 13pt;
    font-weight: 500;
    color: #222;
    margin-bottom: 6pt;
    padding-bottom: 3pt;
    border-bottom: 0.5pt solid #bbb;
  }

  /* Tabela */
  .p-table { width: 100%; border-collapse: collapse; font-size: 9pt; }
  .p-table th {
    background: #efece6;
    font-weight: 500;
    text-align: left;
    padding: 5pt 6pt;
    border-bottom: 1pt solid #888;
    font-size: 8pt;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #333;
  }
  .p-table td {
    padding: 4pt 6pt;
    border-bottom: 0.3pt solid #ddd;
    color: #222;
    vertical-align: top;
  }
  .p-table th.num, .p-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
  .p-note { color: #666; font-style: italic; font-size: 8pt; }

  .p-total-table { width: 60%; margin-left: auto; font-size: 9.5pt; }
  .p-total-table td { border-bottom: 0.3pt solid #ccc; padding: 4pt 6pt; }
  .p-total-row td {
    border-top: 0.8pt solid #222 !important;
    border-bottom: none !important;
    padding-top: 6pt !important;
    font-size: 10.5pt;
  }

  /* Passos */
  .p-steps { margin-left: 14pt; }
  .p-steps li { margin-bottom: 5pt; line-height: 1.5; }

  /* Rodapé */
  .p-foot {
    margin-top: 18pt;
    padding-top: 8pt;
    border-top: 0.5pt solid #bbb;
    text-align: center;
    font-size: 8pt;
    color: #888;
    font-style: italic;
  }
}
</style>
