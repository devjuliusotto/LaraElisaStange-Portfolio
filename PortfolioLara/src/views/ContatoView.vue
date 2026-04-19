<script setup lang="ts">
import FadeIn from '../components/FadeIn.vue'
import { ref } from 'vue'

const form = ref({ nome: '', email: '', assunto: '', mensagem: '' })
const sent = ref(false)
const sending = ref(false)

function handleSubmit() {
  sending.value = true
  setTimeout(() => {
    sending.value = false
    sent.value = true
  }, 800)
}
</script>

<template>
  <div>
    <!-- Header -->
    <section class="section-pad" style="background: var(--c-sage-light);">
      <div class="container">
        <FadeIn>
          <p class="section-label">Vamos conversar</p>
          <h1 class="t-h1" style="margin-bottom: 1rem;">Contato</h1>
          <p class="t-body" style="max-width: 520px; color: var(--c-olive-brown);">
            Estou disponível para projetos, parcerias e colaborações. Preencha o formulário ou entre em contato diretamente pelo e-mail.
          </p>
        </FadeIn>
      </div>
    </section>

    <!-- Formulário + Info -->
    <section class="section-pad" style="background: var(--c-off-white);">
      <div class="container">
        <div class="contact-layout">
          <!-- Form -->
          <FadeIn>
            <div class="contact-form-area">
              <div v-if="!sent" class="form-wrapper">
                <h2 class="t-h3" style="margin-bottom: 2rem;">Enviar mensagem</h2>
                <form @submit.prevent="handleSubmit" class="contact-form">
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label t-label">Nome</label>
                      <input v-model="form.nome" type="text" class="form-input" placeholder="Seu nome" required />
                    </div>
                    <div class="form-group">
                      <label class="form-label t-label">E-mail</label>
                      <input v-model="form.email" type="email" class="form-input" placeholder="seu@email.com" required />
                    </div>
                  </div>
                  <div class="form-group">
                    <label class="form-label t-label">Assunto</label>
                    <select v-model="form.assunto" class="form-input" required>
                      <option value="" disabled selected>Selecione um assunto</option>
                      <option>Desenvolvimento de receitas</option>
                      <option>Fichas técnicas</option>
                      <option>Criação de cardápio</option>
                      <option>Consultoria gastronômica</option>
                      <option>Pesquisa e projetos acadêmicos</option>
                      <option>Outro</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label t-label">Mensagem</label>
                    <textarea v-model="form.mensagem" class="form-input form-textarea" placeholder="Descreva seu projeto ou solicitação..." required rows="6"></textarea>
                  </div>
                  <button type="submit" class="btn btn-outline form-submit" :disabled="sending">
                    <span v-if="!sending">Enviar mensagem</span>
                    <span v-else>Enviando...</span>
                    <svg v-if="!sending" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </form>
              </div>

              <!-- Success state -->
              <div v-else class="form-success">
                <div class="success-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <h3 class="t-h3" style="margin-bottom: 0.75rem;">Mensagem enviada!</h3>
                <p class="t-body" style="color: var(--c-olive-brown);">Obrigada pelo contato. Responderei em breve.</p>
                <button class="btn btn-text" style="margin-top: 1.5rem;" @click="sent = false; form = { nome: '', email: '', assunto: '', mensagem: '' }">
                  Enviar outra mensagem
                </button>
              </div>
            </div>
          </FadeIn>

          <!-- Info -->
          <FadeIn :delay="150">
            <div class="contact-info">
              <div class="info-block">
                <p class="t-label info-label">E-mail</p>
                <a href="mailto:lara@laraelisastange.com.br" class="info-value contact-email">
                  lara@laraelisastange.com.br
                </a>
              </div>
              <div class="info-block">
                <p class="t-label info-label">Instagram</p>
                <a href="#" target="_blank" rel="noopener" class="info-value">
                  @larasobrenome
                </a>
              </div>
              <div class="info-block">
                <p class="t-label info-label">LinkedIn</p>
                <a href="#" target="_blank" rel="noopener" class="info-value">
                  linkedin.com/in/larasobrenome
                </a>
              </div>
              <div class="info-block info-block-highlight">
                <p class="t-label info-label">Disponibilidade</p>
                <p class="t-body" style="font-size: 0.9rem; color: var(--c-brown);">
                  Aberta a projetos de desenvolvimento de receitas, fichas técnicas, cardápios e consultoria. Respondo em até 48h.
                </p>
              </div>
              <div class="info-block">
                <p class="t-label info-label">Currículo</p>
                <a href="#" class="btn btn-download" download style="margin-top: 0.75rem; display: inline-flex;">
                  Baixar currículo PDF
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 16V4M8 12l4 4 4-4M4 20h16"/></svg>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <!-- Quote -->
    <section class="section-pad" style="background: var(--c-beige);">
      <div class="container-sm" style="text-align: center;">
        <FadeIn>
          <p class="section-label" style="justify-content: center;">Filosofia</p>
          <blockquote class="contact-quote t-h2">
            "Cada projeto começa com uma pergunta e termina com um prato."
          </blockquote>
        </FadeIn>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-layout {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: clamp(3rem, 6vw, 6rem);
  align-items: start;
}

.form-wrapper h2 { color: var(--c-brown); }
.contact-form { display: flex; flex-direction: column; gap: 1.5rem; }
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-label {
  color: var(--c-olive-brown);
  display: block;
}
.form-input {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid rgba(90, 62, 43, 0.2);
  background: var(--c-white-soft);
  color: var(--c-brown);
  font-size: 0.9rem;
  font-weight: 300;
  outline: none;
  transition: border-color 0.25s;
  appearance: none;
  border-radius: 0;
}
.form-input:focus { border-color: var(--c-terracotta); }
.form-input::placeholder { color: var(--c-olive-brown); opacity: 0.5; }
.form-textarea { resize: vertical; min-height: 160px; }
.form-submit {
  align-self: flex-start;
  margin-top: 0.5rem;
}
.form-submit:disabled { opacity: 0.6; cursor: not-allowed; }

.form-success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 3rem;
  background: var(--c-sage-light);
  border: var(--border-subtle);
}
.success-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(107, 124, 74, 0.15);
  color: var(--c-olive);
  margin-bottom: 1.5rem;
  border-radius: 50%;
}

.contact-info {
  position: sticky;
  top: calc(var(--header-h) + 2rem);
  display: flex;
  flex-direction: column;
  gap: 0;
}
.info-block {
  padding-block: 1.5rem;
  border-bottom: var(--border-subtle);
}
.info-label {
  color: var(--c-olive-brown);
  margin-bottom: 0.5rem;
  display: block;
}
.info-value {
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--c-brown);
  transition: color 0.25s;
}
.info-value:hover { color: var(--c-terracotta); }
.contact-email { font-size: 1.05rem; }
.info-block-highlight {
  background: var(--c-sage-light);
  padding: 1.25rem;
  margin-block: 0;
  border: none;
  border-bottom: var(--border-subtle);
}

.contact-quote {
  font-style: italic;
  color: var(--c-brown);
  line-height: 1.3;
}

@media (max-width: 900px) {
  .contact-layout { grid-template-columns: 1fr; }
  .contact-info { position: static; }
  .form-row { grid-template-columns: 1fr; }
}
</style>
