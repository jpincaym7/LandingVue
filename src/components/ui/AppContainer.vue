<template>
  <div :class="['container', `container-${size}`]">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg', 'xl'].includes(val)
  }
});
</script>

<style scoped>
.container {
  width: 100%;
  margin: 0 auto;
  padding-left: var(--container-padding);
  padding-right: var(--container-padding);
}

.container-sm { max-width: 800px; }
.container-md { max-width: var(--container-max-width); }
.container-lg { max-width: 1440px; }
.container-xl { max-width: 100%; }
</style>
