<template>
  <form @submit.prevent="submitHandler" novalidate>
    <slot :is-submitting="isSubmitting" :is-submitted="isSubmitted" :is-valid="isValid" :reset-form="resetForm"></slot>
  </form>
</template>

<script setup>
import { provide } from 'vue';
import { useForm } from '../../../composables/useForm';

const props = defineProps({
  initialValues: { type: Object, required: true },
  validationRules: { type: Object, default: () => ({}) }
});

const emit = defineEmits(['submit']);

const { values, errors, touched, isValid, isSubmitting, isSubmitted, handleBlur, handleInput, validateField, handleSubmit, resetForm } = useForm(props.initialValues, props.validationRules);

provide('formContext', { values, errors, touched, handleBlur, handleInput, validateField });

const submitHandler = handleSubmit(async (formValues, { resetForm }) => {
  await emit('submit', formValues, { resetForm });
});
</script>
