<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <h2 class="stencil mb-10 text-[clamp(2.25rem,4.6vw,3rem)] md:mb-14">{{ title }}</h2>
</template>
