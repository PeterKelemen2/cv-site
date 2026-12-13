<script setup>
// The pointer in the UI replicas. useMockStage moves it (transform) and sets --click
// (1 right at a click, fading to 0) for the press and the ring.
</script>

<template>
  <div class="mock-cursor">
    <span class="mock-cursor__ring" />
    <svg viewBox="0 0 16 20">
      <path d="M1 1l0 15.5 4.2-4 2.9 6.6 2.4-1.1-2.8-6.4 5.8-.2z" />
    </svg>
  </div>
</template>

<style scoped>
.mock-cursor {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 20;
  pointer-events: none;
  will-change: transform;
}
.mock-cursor svg {
  position: relative;
  width: 15px;
  height: 19px;
  fill: #fff;
  stroke: #0d1014;
  stroke-width: 1.2;
  stroke-linejoin: round;
  filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.5));
  transform: scale(calc(1 - var(--click, 0) * 0.12));
  transform-origin: 1px 1px;
}
.mock-cursor__ring {
  position: absolute;
  top: -14px;
  left: -14px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid rgb(228 231 236 / 0.85);
  opacity: var(--click, 0);
  transform: scale(calc(1.3 - var(--click, 0) * 0.7));
}
</style>
