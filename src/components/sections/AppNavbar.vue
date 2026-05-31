<template>
  <header class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="navbar-container">
      <a href="#" class="logo">
        <span class="logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </span>
        <span class="logo-text">Zenith</span>
      </a>

      <nav class="desktop-nav">
        <a v-for="link in navLinks" :key="link.label" :href="isHome ? link.href : `/${link.href}`" class="nav-link">
          {{ link.label }}
        </a>
        <router-link to="/design-system" class="nav-link ds-tab">Design System</router-link>
      </nav>

      <button class="mobile-toggle" @click="isMobileMenuOpen = !isMobileMenuOpen" aria-label="Toggle menu">
        <span class="line" :class="{ 'line-1-open': isMobileMenuOpen }"></span>
        <span class="line" :class="{ 'line-2-open': isMobileMenuOpen }"></span>
        <span class="line" :class="{ 'line-3-open': isMobileMenuOpen }"></span>
      </button>
    </div>

    <div class="mobile-menu" :class="{ 'is-open': isMobileMenuOpen }">
      <nav class="mobile-nav">
        <a v-for="link in navLinks" :key="link.label" :href="isHome ? link.href : `/${link.href}`" class="mobile-link" @click="isMobileMenuOpen = false">
          {{ link.label }}
        </a>
        <router-link to="/design-system" class="mobile-link ds-tab" @click="isMobileMenuOpen = false">
          Design System
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { navLinks } from '../../data/content';

const route = useRoute();
const isHome = computed(() => route.path === '/');

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--navbar-height);
  background: transparent;
  transition: all var(--transition-base);
  z-index: 50;
}

.navbar.scrolled {
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  border-bottom: 1px solid var(--color-border);
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
}

.logo-icon {
  color: var(--color-primary-600);
  display: flex;
}

.logo-text {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-xl);
  letter-spacing: var(--letter-spacing-tight);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.desktop-nav {
  display: none;
}

@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
    align-items: center;
    gap: var(--space-8);
  }
}

.nav-link {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-primary-600);
}

.ds-tab {
  background: var(--color-primary-50);
  color: var(--color-primary-800);
  font-weight: var(--font-weight-semibold);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
}

.ds-tab:hover {
  background: var(--color-primary-100);
  color: var(--color-primary-900);
}

.mobile-toggle {
  display: block;
  width: 24px;
  height: 24px;
  position: relative;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 60;
  padding: 0;
}

@media (min-width: 768px) {
  .mobile-toggle {
    display: none;
  }
}

.line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--color-text-primary);
  border-radius: var(--radius-full);
  transition: all var(--transition-base);
}

.line:nth-child(1) { top: 4px; }
.line:nth-child(2) { top: 11px; }
.line:nth-child(3) { top: 18px; }

.line-1-open { transform: translateY(7px) rotate(45deg); }
.line-2-open { opacity: 0; }
.line-3-open { transform: translateY(-7px) rotate(-45deg); }

.mobile-menu {
  position: fixed;
  top: var(--navbar-height);
  right: -100%;
  width: 100%;
  height: calc(100vh - var(--navbar-height));
  background: var(--color-surface);
  transition: right var(--transition-spring);
  border-top: 1px solid var(--color-border);
  overflow-y: auto;
  z-index: 40;
}

@media (min-width: 768px) {
  .mobile-menu {
    display: none;
  }
}

.mobile-menu.is-open {
  right: 0;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  padding: var(--space-6);
  gap: var(--space-4);
}

.mobile-link {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.mobile-link:hover {
  background: var(--color-primary-50);
  color: var(--color-primary-600);
}

.mobile-nav .ds-tab {
  background: transparent;
  padding-left: var(--space-4);
  border-radius: var(--radius-lg);
}
</style>
