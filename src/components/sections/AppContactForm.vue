<template>
  <section id="contact" class="section contact-section">
    <div class="contact-bg"></div>
    <AppContainer class="contact-container">
      <div ref="target" class="contact-content">
        <SectionTitle
          title="Crea tu Cuenta"
          subtitle="Unete a mas de 150,000 usuarios y toma el control de tus finanzas personales hoy mismo. El registro toma menos de un minuto."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <AppCard
          variant="glass"
          class="contact-card"
          :class="{ 'animate-fade-in-up': isVisible }"
        >
          <Form
            :initial-values="{ name: '', lastName: '', email: '', password: '' }"
            :validation-rules="{
              name: [isRequired, isName, (val) => maxLength(val, 50)],
              lastName: [isRequired, isName, (val) => maxLength(val, 50)],
              email: [isEmail],
              password: [isPassword]
            }"
            @submit="onSubmit"
            v-slot="{ isSubmitting, isSubmitted, isValid, resetForm }"
          >
            <div v-if="isSubmitted" class="success-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="success-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <h3 class="success-title">¡Cuenta Creada!</h3>
              <p class="success-desc">Hemos enviado un correo de confirmacion. Revisa tu bandeja de entrada.</p>
              <AppButton variant="outline" @click="resetForm">Crear otra cuenta</AppButton>
            </div>

            <fieldset v-else class="form-fieldset">
              <legend class="sr-only">Formulario de registro Zenith</legend>
              <div class="form-grid">
                
                <FormField name="name" v-slot="{ componentField }">
                  <FormItem>
                    <FormLabel>Nombre *</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Tu nombre" v-bind="componentField" required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="lastName" v-slot="{ componentField }">
                  <FormItem>
                    <FormLabel>Apellido *</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Tu apellido" v-bind="componentField" required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

              </div>
              
              <FormField name="email" v-slot="{ componentField }">
                <FormItem>
                  <FormLabel>Correo electronico *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="tu@correo.com" v-bind="componentField" required />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>

              <FormField name="password" v-slot="{ componentField }">
                <FormItem>
                  <FormLabel>Contraseña *</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Crea una contraseña segura" v-bind="componentField" required />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>

              <AppButton
                type="submit"
                variant="primary"
                size="lg"
                class="submit-btn"
                :disabled="isSubmitting || !isValid"
              >
                <span v-if="isSubmitting">Procesando...</span>
                <span v-else>Comenzar ahora</span>
              </AppButton>
            </fieldset>
          </Form>
        </AppCard>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import { isRequired, isEmail, isPassword, isName, maxLength } from '../../utils/validators';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import AppButton from '../ui/AppButton.vue';
import SectionTitle from '../ui/SectionTitle.vue';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage, Input, Textarea } from '../ui/form';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });

const onSubmit = async (formValues, { resetForm }) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
};
</script>

<style scoped>
.contact-section {
  position: relative;
  overflow: hidden;
  padding-top: var(--space-24);
  padding-bottom: var(--space-24);
}

.contact-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0.4;
  pointer-events: none;
  background: var(--gradient-card);
}

.contact-container {
  position: relative;
  z-index: 10;
}

.contact-card {
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 639px) {
  .contact-card {
    width: calc(100% - 2rem);
    margin: 0 1rem;
  }
}

.success-state {
  text-align: center;
  padding: var(--space-8) 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}

.success-icon {
  color: var(--color-success);
}

.success-title {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-success);
}

.success-desc {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-4);
}

.form-fieldset {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  border: none;
  padding: 0;
  margin: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

@media (min-width: 640px) {
  .form-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.select-wrapper {
  position: relative;
  width: 100%;
}

.form-select {
  width: 100%;
  height: 44px;
  padding: 0 var(--space-4);
  font-size: var(--font-size-base);
  font-family: var(--font-family-body);
  color: var(--color-text-primary);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  transition: all var(--transition-base);
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.25rem;
}

.form-select:focus {
  border-color: var(--color-primary-500);
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
}

.form-item.has-error .form-select {
  border-color: var(--color-error);
  background-color: var(--color-error-bg);
}

.submit-btn {
  width: 100%;
  margin-top: var(--space-2);
}
</style>
