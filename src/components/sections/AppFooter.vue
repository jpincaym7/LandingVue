<template>
  <footer class="footer">
    <AppContainer class="footer-container">
      <div class="footer-top">
        
        <div class="brand-col">
          <a href="#" class="logo">
            <span class="logo-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </span>
            <span class="logo-text">Zenith</span>
          </a>
          <p class="brand-desc">
            La plataforma financiera integral para gestionar, ahorrar e invertir tu patrimonio con tecnologia de clase mundial.
          </p>
          <div class="social-links">
            <a href="#" class="social-link" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" class="social-link" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" class="social-link" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <div class="links-grid">
          <div v-for="(section, key) in footerLinks" :key="key" class="link-col">
            <h4 class="link-title">{{ section.title }}</h4>
            <ul class="link-list">
              <li v-for="link in section.links" :key="link.label">
                <a :href="link.href" class="link-item">
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">&copy; {{ currentYear }} Zenith Finance Inc. Todos los derechos reservados.</p>
        <div class="legal-links">
          <a href="#" class="legal-link">Privacidad</a>
          <a href="#" class="legal-link">Terminos</a>
          <a href="#" class="legal-link">Cookies</a>
        </div>
      </div>
    </AppContainer>
  </footer>
</template>

<script setup>
import { computed } from 'vue';
import { footerLinks } from '../../data/content';
import AppContainer from '../ui/AppContainer.vue';

const currentYear = computed(() => new Date().getFullYear());
</script>

<style scoped>
.footer {
  background-color: var(--color-primary-950);
  color: var(--color-neutral-400);
  padding-top: var(--space-16);
  padding-bottom: var(--space-16);
  border-top: 1px solid var(--color-primary-900);
}

.footer-container {
  padding-left: var(--space-6);
  padding-right: var(--space-6);
}

@media (min-width: 768px) {
  .footer-container {
    padding-left: var(--space-8);
    padding-right: var(--space-8);
  }
}

.footer-top {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
  justify-content: space-between;
  margin-bottom: var(--space-16);
}

@media (min-width: 1024px) {
  .footer-top {
    flex-direction: row;
    gap: var(--space-8);
  }
}

.brand-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

@media (min-width: 1024px) {
  .brand-col {
    max-width: 320px;
  }
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
}

.logo-icon {
  color: var(--color-secondary-400);
  display: flex;
}

.logo-text {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-2xl);
  color: var(--color-text-inverse);
  letter-spacing: var(--letter-spacing-tight);
}

.brand-desc {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
}

.social-links {
  display: flex;
  gap: var(--space-4);
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-primary-900);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-inverse);
  transition: all var(--transition-fast);
  text-decoration: none;
}

.social-link:hover {
  background: var(--color-primary-800);
  color: var(--color-secondary-400);
  transform: translateY(-2px);
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
}

@media (min-width: 768px) {
  .links-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .links-grid {
    gap: var(--space-16);
  }
}

.link-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.link-title {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-inverse);
}

.link-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  list-style: none;
  padding: 0;
  margin: 0;
}

.link-item {
  font-size: var(--font-size-sm);
  color: var(--color-neutral-400);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.link-item:hover {
  color: var(--color-text-inverse);
}

.footer-bottom {
  padding-top: var(--space-8);
  border-top: 1px solid var(--color-primary-900);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  align-items: center;
  justify-content: space-between;
  font-size: var(--font-size-sm);
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
  }
}

.copyright {
  margin: 0;
}

.legal-links {
  display: flex;
  gap: var(--space-6);
}

.legal-link {
  color: var(--color-neutral-400);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.legal-link:hover {
  color: var(--color-text-inverse);
}
</style>
