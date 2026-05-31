<template>
  <section class="hero">
    <div class="hero-bg">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
      <div class="shape shape-1">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>
      </div>
      <div class="shape shape-2">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
      </div>
      <div class="shape shape-3">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/></svg>
      </div>
    </div>

    <AppContainer class="hero-content-wrapper">
      <div class="hero-content">
        <div class="animate-fade-in-up">
          <AppBadge variant="accent" class="hero-badge">
            {{ heroContent.badge }}
          </AppBadge>
        </div>
        
        <h1 class="hero-title animate-fade-in-up delay-1">
          <span class="text-gradient">Toma el Control Total</span><br class="title-break" />
          de tus Finanzas Personales
        </h1>
        
        <p class="hero-subtitle animate-fade-in-up delay-2">
          {{ heroContent.subtitle }}
        </p>
        
        <div class="hero-actions animate-fade-in-up delay-3">
          <AppButton variant="primary" size="lg" href="#pricing">
            {{ heroContent.ctaPrimary }}
          </AppButton>
          <AppButton variant="outline" size="lg" href="#features">
            {{ heroContent.ctaSecondary }}
          </AppButton>
        </div>
        
        <div class="stats-card animate-fade-in delay-4">
          <div class="stat-item">
            <span class="stat-value">150k+</span>
            <span class="stat-label">Usuarios</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-value">$2.4B</span>
            <span class="stat-label">Gestionados</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-value">99.9%</span>
            <span class="stat-label">Uptime</span>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { heroContent } from '../../data/content';
import AppContainer from '../ui/AppContainer.vue';
import AppButton from '../ui/AppButton.vue';
import AppBadge from '../ui/AppBadge.vue';
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding-top: calc(var(--navbar-height) + var(--space-16));
  padding-bottom: var(--space-16);
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: var(--radius-full);
  filter: blur(80px);
  opacity: 0.1;
  animation: pulse-glow 8s infinite alternate;
}

.blob-1 {
  background: var(--color-primary-800);
  top: 10%;
  left: 20%;
  width: 400px;
  height: 400px;
}

.blob-2 {
  background: var(--color-secondary-500);
  bottom: 10%;
  right: 10%;
  width: 500px;
  height: 500px;
  animation-delay: -4s;
}

.blob-3 {
  background: var(--color-accent-400);
  top: 40%;
  left: 50%;
  width: 300px;
  height: 300px;
  animation-delay: -2s;
}

.shape {
  position: absolute;
  opacity: 0.4;
  animation: pulse-glow 6s infinite alternate;
}

.shape-1 {
  top: 20%;
  right: 15%;
  color: var(--color-primary-400);
}

.shape-2 {
  top: 60%;
  left: 10%;
  color: var(--color-secondary-400);
  animation-delay: 1s;
}

.shape-3 {
  bottom: 20%;
  right: 30%;
  color: var(--color-accent-400);
  animation-delay: 2s;
}

.hero-content-wrapper {
  position: relative;
  z-index: 10;
  width: 100%;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-badge {
  margin-bottom: var(--space-6);
}

.hero-title {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  margin-bottom: var(--space-6);
  color: var(--color-text-primary);
  padding: 0 var(--space-4);
}

@media (min-width: 640px) {
  .hero-title {
    font-size: var(--font-size-5xl);
  }
}

@media (min-width: 768px) {
  .hero-title {
    font-size: var(--font-size-6xl);
  }
}

.title-break {
  display: none;
}

@media (min-width: 640px) {
  .title-break {
    display: block;
  }
}

.text-gradient {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-10);
  max-width: 600px;
  line-height: var(--line-height-relaxed);
  padding: 0 var(--space-4);
}

@media (min-width: 640px) {
  .hero-subtitle {
    font-size: var(--font-size-lg);
  }
}

@media (min-width: 768px) {
  .hero-subtitle {
    font-size: var(--font-size-xl);
  }
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-4);
  margin-bottom: var(--space-16);
}

.stats-card {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
  width: 90%;
  max-width: 768px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
  padding: var(--space-6);
  margin-top: var(--space-8);
}

@media (min-width: 768px) {
  .stats-card {
    flex-direction: row;
    width: 100%;
    gap: var(--space-12);
    padding: var(--space-8);
    margin-top: 0;
  }
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-primary-600);
}

.stat-divider {
  width: 100%;
  height: 1px;
  background: var(--color-neutral-200);
}

@media (min-width: 768px) {
  .stat-divider {
    width: 1px;
    height: var(--space-8);
  }
}

@keyframes pulse-glow {
  0% { transform: scale(1); opacity: 0.1; }
  100% { transform: scale(1.1); opacity: 0.2; }
}
</style>
