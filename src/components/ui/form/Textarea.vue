<template>
  <textarea
    class="ui-textarea"
    :class="{ 
      'has-error': formItemContext.error,
      'is-valid': formItemContext.isValid
    }"
    v-bind="$attrs"
  ></textarea>
</template>

<script setup>
import { inject } from 'vue';
const formItemContext = inject('formItemContext', {});
</script>

<style scoped>
.ui-textarea {
  width: 100%;
  min-height: 120px;
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-family-body);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  resize: vertical;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.ui-textarea:focus {
  border-color: var(--color-primary-500);
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
}

.ui-textarea.has-error {
  border-color: var(--color-error);
  background-color: var(--color-error-bg);
}

.ui-textarea.has-error:focus {
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.15);
}

.ui-textarea.is-valid {
  border-color: var(--color-success);
}

.ui-textarea.is-valid:focus {
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.15);
}
</style>
