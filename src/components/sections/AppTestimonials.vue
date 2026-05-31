<template>
  <section id="testimonials" class="section">
    <AppContainer>
      <div ref="target">
        <SectionTitle
          badge="Opiniones"
          title="Lo que Dicen Nuestros Usuarios"
          subtitle="Unete a miles de personas que ya estan multiplicando su patrimonio con Zenith."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <div class="testimonials-grid">
          <AppCard
            v-for="(test, index) in testimonials"
            :key="test.name"
            variant="glass"
            class="testimonial-card"
            :class="{ 'animate-fade-in-up': isVisible }"
            :style="{ 'animation-delay': `${index * 0.15}s` }"
          >
            <div class="rating">
              <svg v-for="i in test.rating" :key="i" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <p class="quote">"{{ test.quote }}"</p>
            <div class="author-info">
              <div class="author-avatar">
                {{ test.initial }}
              </div>
              <div class="author-details">
                <div class="author-name">{{ test.name }}</div>
                <div class="author-role">{{ test.role }}</div>
              </div>
            </div>
          </AppCard>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { testimonials } from '../../data/content';
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import SectionTitle from '../ui/SectionTitle.vue';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });
</script>

<style scoped>
.section {
  padding-top: var(--section-padding-y);
  padding-bottom: var(--section-padding-y);
}

.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  padding: 0 var(--space-4);
}

@media (min-width: 640px) {
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
    padding: 0;
  }
}

@media (min-width: 1024px) {
  .testimonials-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-8);
  }
}

.testimonial-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}

.rating {
  display: flex;
  flex-direction: row;
  gap: 2px;
  margin-bottom: var(--space-4);
  color: var(--color-accent-500);
}

.quote {
  font-style: italic;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-6);
  flex-grow: 1;
}

.author-info {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.author-avatar {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-lg);
  color: var(--color-text-inverse);
  background: var(--gradient-primary);
}

.author-details {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.author-role {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>
