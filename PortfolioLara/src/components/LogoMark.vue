<script setup lang="ts">
defineProps<{ size?: number; mono?: boolean }>()
</script>

<template>
  <!-- LS Monogram: L geometric (brown) + S organic (terracotta) -->
  <svg
    :width="size ?? 80"
    :height="size ? size * 0.6 : 48"
    viewBox="0 0 104 62"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    aria-label="Lara Elisa Stange — Logo"
    class="logo-svg"
  >
    <!-- L — geometric, angular, brown -->
    <path
      d="M 10 8 L 10 54 L 32 54"
      :stroke="mono ? 'currentColor' : '#5A3E2B'"
      stroke-width="2.2"
      stroke-linecap="square"
      stroke-linejoin="miter"
    />

    <!-- Thin vertical separator -->
    <line
      x1="40" y1="18" x2="40" y2="48"
      :stroke="mono ? 'currentColor' : '#5A3E2B'"
      stroke-width="0.5"
      opacity="0.3"
    />

    <!-- S — organic, curved, terracotta -->
    <!-- Top arc: from right, sweeps UP-LEFT to (52,18) -->
    <!-- Mid sweep: goes DOWN-RIGHT to (92,42) -->
    <!-- Bottom arc: sweeps DOWN-LEFT to (52,50) -->
    <path
      d="M 92 14 C 92 4, 52 4, 52 18 C 52 28, 92 32, 92 42 C 92 56, 52 56, 52 50"
      :stroke="mono ? 'currentColor' : '#C65D3A'"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style scoped>
.logo-svg { display: block; }
</style>
