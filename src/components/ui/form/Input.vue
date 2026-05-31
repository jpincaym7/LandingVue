<template>
  <input
    class="ui-input"
    :class="{ 
      'has-error': formItemContext.error,
      'is-valid': formItemContext.isValid
    }"
    v-bind="$attrs"
  />
</template>

<script setup>
import { inject } from 'vue';
const formItemContext = inject('formItemContext', {});
</script>

<style scoped>
.ui-input {
  width: 100%;
  height: 44px;
  padding: 0 var(--space-4);
  font-family: var(--font-family-body);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.ui-input:focus {
  border-color: var(--color-primary-500);
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
}

.ui-input.has-error {
  border-color: var(--color-error);
  background-color: var(--color-error-bg);
}

.ui-input.has-error:focus {
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.15);
}

.ui-input.is-valid {
  border-color: var(--color-success);
}

.ui-input.is-valid:focus {
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.15);
}
</style>
