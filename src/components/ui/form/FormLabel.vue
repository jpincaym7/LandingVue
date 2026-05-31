<template>
  <label :for="formItemContext.id" class="form-label" :class="{ 'text-error': formItemContext.error }">
    <slot></slot>
  </label>
</template>

<script setup>
import { inject } from 'vue';
const formItemContext = inject('formItemContext', {});
</script>

<style scoped>
.form-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  transition: color var(--transition-fast);
}
.text-error {
  color: var(--color-error);
}
</style>
