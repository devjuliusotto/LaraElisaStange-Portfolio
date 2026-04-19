<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{ delay?: number; threshold?: number }>()

const el = ref<HTMLElement>()
let observer: IntersectionObserver

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        el.value?.classList.add('is-visible')
        observer.disconnect()
      }
    },
    { threshold: props.threshold ?? 0.1 }
  )
  if (el.value) observer.observe(el.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div
    ref="el"
    class="fade-up"
    :style="delay ? `transition-delay: ${delay}ms` : ''"
  >
    <slot />
  </div>
</template>
