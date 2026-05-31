<template>
  <transition name="fade">
    <p v-if="formItemContext.error" class="form-message">
      {{ formItemContext.error }}
    </p>
  </transition>
</template>

<script setup>
import { inject } from 'vue';
const formItemContext = inject('formItemContext', {});
</script>

<style scoped>
.form-message {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-error);
  margin: 0;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-2px);
}
</style>
