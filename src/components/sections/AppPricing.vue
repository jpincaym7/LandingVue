<template>
  <section id="pricing" class="section">
    <AppContainer>
      <div ref="target">
        <SectionTitle
          badge="Planes"
          title="Elige tu Plan"
          subtitle="Opciones flexibles para individuos y familias comprometidas con su crecimiento financiero."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <div class="pricing-grid">
          <AppCard
            v-for="(plan, index) in pricingPlans"
            :key="plan.name"
            :variant="plan.highlighted ? 'elevated' : 'glass'"
            class="pricing-card"
            :class="[
              plan.highlighted ? 'pricing-card-highlighted' : '',
              { 'animate-fade-in-up': isVisible }
            ]"
            :style="{ 'animation-delay': `${index * 0.15}s` }"
          >
            <div v-if="plan.badge" class="plan-badge-wrapper">
              <AppBadge variant="accent" class="plan-badge">{{ plan.badge }}</AppBadge>
            </div>
            
            <h3 class="plan-name">{{ plan.name }}</h3>
            <div class="price-container">
              <span class="price">{{ plan.price }}</span>
              <span v-if="plan.period" class="period">{{ plan.period }}</span>
            </div>
            <p class="plan-desc">{{ plan.description }}</p>
            
            <ul class="plan-features">
              <li v-for="feat in plan.features" :key="feat" class="feature-item">
                <svg class="feature-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                <span>{{ feat }}</span>
              </li>
            </ul>
            
            <AppButton
              :variant="plan.highlighted ? 'primary' : 'outline'"
              size="lg"
              class="plan-btn"
            >
              {{ plan.cta }}
            </AppButton>
          </AppCard>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { pricingPlans } from '../../data/content';
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import AppBadge from '../ui/AppBadge.vue';
import AppButton from '../ui/AppButton.vue';
import SectionTitle from '../ui/SectionTitle.vue';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });
</script>

<style scoped>
.section {
  padding-top: var(--section-padding-y);
  padding-bottom: var(--section-padding-y);
}

.pricing-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  max-width: 1100px;
  margin: 0 auto;
  align-items: stretch;
  padding: 0 var(--space-4);
  margin-top: var(--space-12);
}

@media (min-width: 768px) {
  .pricing-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-6);
    padding: 0;
    margin-top: 0;
  }
}

@media (min-width: 1024px) {
  .pricing-grid {
    gap: var(--space-8);
  }
}

.pricing-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: var(--space-8);
  height: 100%;
}

.pricing-card-highlighted {
  border-color: var(--color-primary-400);
  transform: scale(1);
  z-index: 10;
}

@media (min-width: 768px) {
  .pricing-card-highlighted {
    transform: scale(1.05);
  }
}

.plan-badge-wrapper {
  position: absolute;
  top: -1rem;
  left: 50%;
  transform: translateX(-50%);
}

.plan-badge {
  box-shadow: var(--shadow-md);
}

.plan-name {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
  text-align: center;
}

.price-container {
  text-align: center;
  margin-bottom: var(--space-4);
}

.price {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.period {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.plan-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: var(--space-6);
  min-height: 40px;
}

.plan-features {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-8);
  flex-grow: 1;
  list-style: none;
  padding: 0;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
}

.feature-icon {
  width: 20px;
  height: 20px;
  color: var(--color-primary-500);
  flex-shrink: 0;
}

.plan-btn {
  width: 100%;
  margin-top: auto;
}
</style>
