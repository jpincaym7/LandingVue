<template>
  <slot :componentField="componentField" :value="value" :error="error"></slot>
</template>

<script setup>
import { inject, provide, computed, reactive } from 'vue';

const props = defineProps({
  name: { type: String, required: true }
});

const formContext = inject('formContext');
if (!formContext) throw new Error('FormField must be used within Form');

const error = computed(() => {
  if (formContext.touched[props.name]) {
    return formContext.errors[props.name] || '';
  }
  return '';
});

const value = computed(() => formContext.values[props.name]);

const componentField = computed(() => ({
  name: props.name,
  id: props.name,
  value: value.value,
  onInput: (e) => {
    const val = e.target ? e.target.value : e;
    formContext.handleInput(props.name, val);
  },
  onChange: (e) => {
    const val = e.target ? e.target.value : e;
    formContext.handleInput(props.name, val);
  },
  onBlur: () => {
    formContext.handleBlur(props.name);
  }
}));

const isValidField = computed(() => {
  return formContext.touched[props.name] && !formContext.errors[props.name] && String(formContext.values[props.name]).length > 0;
});

provide('formItemContext', reactive({
  id: props.name,
  name: props.name,
  error,
  isValid: isValidField
}));
</script>
