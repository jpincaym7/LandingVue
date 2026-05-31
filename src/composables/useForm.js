import { reactive, ref, computed } from 'vue';

export function useForm(initialValues, validationRules = {}) {
  const values = reactive({ ...initialValues });
  const errors = reactive({});
  const touched = reactive({});
  const isSubmitting = ref(false);
  const isSubmitted = ref(false);

  for (const key in initialValues) {
    errors[key] = '';
    touched[key] = false;
  }

  const validateField = (name, value) => {
    const rules = validationRules[name];
    if (!rules) return '';
    for (const rule of rules) {
      const result = rule(value);
      if (!result.valid) return result.message;
    }
    return '';
  };

  const validateAll = () => {
    let valid = true;
    for (const name of Object.keys(validationRules)) {
      const error = validateField(name, values[name]);
      errors[name] = error;
      if (error) {
        valid = false;
      }
    }
    return valid;
  };

  const handleInput = (name, value) => {
    values[name] = value;
    touched[name] = true;
    errors[name] = validateField(name, value);
  };

  const handleBlur = (name) => {
    touched[name] = true;
    errors[name] = validateField(name, values[name]);
  };

  const handleSubmit = (onSubmitCallback) => async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    Object.keys(initialValues).forEach((key) => { touched[key] = true; });

    if (!validateAll()) return;

    isSubmitting.value = true;
    try {
      await onSubmitCallback(values, { resetForm });
      isSubmitted.value = true;
    } catch (err) {
      console.error('Form submission error:', err);
    } finally {
      isSubmitting.value = false;
    }
  };

  const resetForm = () => {
    for (const key in initialValues) {
      values[key] = initialValues[key];
      errors[key] = '';
      touched[key] = false;
    }
    isSubmitting.value = false;
    isSubmitted.value = false;
  };

  const isValid = computed(() => {
    return Object.keys(validationRules).every(
      (name) => !validateField(name, values[name])
    );
  });

  return {
    values, errors, touched, isValid, isSubmitting, isSubmitted,
    handleInput, handleBlur, handleSubmit, resetForm, validateField
  };
}
