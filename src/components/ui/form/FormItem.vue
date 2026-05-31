<template>
  <div class="form-item" :class="{ 'is-valid': formItemContext.isValid }">
    <slot></slot>
  </div>
</template>

<script setup>
import { inject } from 'vue';
const formItemContext = inject('formItemContext', {});
</script>

<style scoped>
.form-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  position: relative;
  width: 100%;
}

.form-item.is-valid :deep(.form-select) {
  border-color: var(--color-success);
}
.form-item.is-valid :deep(.form-select:focus) {
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.15);
}
</style>
