<template>
  <div class="ds-layout">
    <AppNavbar />
    
    <div class="ds-container">
      <aside class="ds-sidebar">
        <h2 class="ds-sidebar-title">Tokens</h2>
        <nav class="ds-sidebar-nav">
          <a href="#colors" class="ds-nav-link">Colores</a>
          <a href="#typography" class="ds-nav-link">Tipografia</a>
          <a href="#spacing" class="ds-nav-link">Espaciado</a>
          <a href="#shadows" class="ds-nav-link">Sombras</a>
          <a href="#borders" class="ds-nav-link">Bordes</a>
          
          <h2 class="ds-sidebar-title secondary-title">Componentes</h2>
          <a href="#buttons" class="ds-nav-link">Botones</a>
          <a href="#inputs" class="ds-nav-link">Inputs</a>
          <a href="#cards" class="ds-nav-link">Cards</a>
          <a href="#badges" class="ds-nav-link">Badges</a>
        </nav>
      </aside>

      <main class="ds-main">
        <div class="ds-header">
          <h1 class="ds-page-title">Design System</h1>
          <p class="ds-page-desc">Guia de estilos y componentes para Zenith Finance.</p>
        </div>

        <section id="colors" class="ds-section">
          <h2 class="section-heading">Colores</h2>
          
          <div class="color-group">
            <h3 class="subsection-heading">Slate (Primary)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`p${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-primary-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>

          <div class="color-group">
            <h3 class="subsection-heading">Cyan (Secondary)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`s${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-secondary-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>

          <div class="color-group">
            <h3 class="subsection-heading">Amber (Accent)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`a${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-accent-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>

          <div class="color-group">
            <h3 class="subsection-heading">Cool Gray (Neutral)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`n${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-neutral-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>
          
          <div class="color-group">
            <h3 class="subsection-heading">Feedback</h3>
            <div class="feedback-grid">
              <div class="color-swatch-container">
                <div class="color-swatch" style="background-color: var(--color-success)"></div>
                <div class="color-label">Success</div>
              </div>
              <div class="color-swatch-container">
                <div class="color-swatch" style="background-color: var(--color-warning)"></div>
                <div class="color-label">Warning</div>
              </div>
              <div class="color-swatch-container">
                <div class="color-swatch" style="background-color: var(--color-error)"></div>
                <div class="color-label">Error</div>
              </div>
            </div>
          </div>
        </section>

        <section id="typography" class="ds-section">
          <h2 class="section-heading">Tipografia</h2>
          
          <div class="type-group">
            <h3 class="subsection-heading">Heading Font (Outfit)</h3>
            <div class="type-samples">
              <div class="type-sample">
                <span class="type-label">6xl</span>
                <span class="type-heading" style="font-size: var(--font-size-6xl)">Heading 1</span>
              </div>
              <div class="type-sample">
                <span class="type-label">5xl</span>
                <span class="type-heading" style="font-size: var(--font-size-5xl)">Heading 2</span>
              </div>
              <div class="type-sample">
                <span class="type-label">4xl</span>
                <span class="type-heading" style="font-size: var(--font-size-4xl)">Heading 3</span>
              </div>
              <div class="type-sample">
                <span class="type-label">3xl</span>
                <span class="type-heading" style="font-size: var(--font-size-3xl)">Heading 4</span>
              </div>
            </div>
          </div>

          <div class="type-group">
            <h3 class="subsection-heading">Body Font (Inter)</h3>
            <div class="type-samples">
              <div class="type-sample">
                <span class="type-label">xl</span>
                <span class="type-body" style="font-size: var(--font-size-xl)">Texto destacado para subtitulos.</span>
              </div>
              <div class="type-sample">
                <span class="type-label">lg</span>
                <span class="type-body" style="font-size: var(--font-size-lg)">Texto grande para parrafos importantes.</span>
              </div>
              <div class="type-sample">
                <span class="type-label">base</span>
                <span class="type-body" style="font-size: var(--font-size-base)">Texto base para la mayoria del contenido.</span>
              </div>
              <div class="type-sample">
                <span class="type-label">sm</span>
                <span class="type-body" style="font-size: var(--font-size-sm)">Texto pequeño para meta datos.</span>
              </div>
              <div class="type-sample">
                <span class="type-label">xs</span>
                <span class="type-body" style="font-size: var(--font-size-xs)">Texto extra pequeño para etiquetas.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="buttons" class="ds-section">
          <h2 class="section-heading">Botones</h2>
          
          <div class="component-group">
            <h3 class="component-label">Variantes (Medium)</h3>
            <div class="component-row">
              <AppButton variant="primary">Primary Button</AppButton>
              <AppButton variant="secondary">Secondary Button</AppButton>
              <AppButton variant="outline">Outline Button</AppButton>
              <AppButton variant="ghost">Ghost Button</AppButton>
              <AppButton variant="primary" disabled>Disabled</AppButton>
            </div>
          </div>
          
          <div class="component-group mt-8">
            <h3 class="component-label">Tamaños (Primary)</h3>
            <div class="component-row">
              <AppButton variant="primary" size="sm">Small</AppButton>
              <AppButton variant="primary" size="md">Medium</AppButton>
              <AppButton variant="primary" size="lg">Large</AppButton>
            </div>
          </div>
        </section>

        <section id="inputs" class="ds-section">
          <h2 class="section-heading">Inputs</h2>
          <div class="inputs-grid">
            <AppInput label="Input Default" name="input1" />
            <AppInput label="Input con Valor" name="input2" modelValue="info@zenith.com" />
            <AppInput label="Input Requerido" name="input3" required />
            <AppInput label="Input con Error" name="input4" error="Este correo ya esta registrado." modelValue="error@zenith.com" />
          </div>
        </section>

        <section id="badges" class="ds-section">
          <h2 class="section-heading">Badges</h2>
          <div class="component-row">
            <AppBadge variant="primary">Primary</AppBadge>
            <AppBadge variant="accent">Accent</AppBadge>
            <AppBadge variant="success">Success</AppBadge>
            <AppBadge variant="warning">Warning</AppBadge>
            <AppBadge variant="error">Error</AppBadge>
            <AppBadge variant="neutral">Neutral</AppBadge>
          </div>
        </section>

        <section id="cards" class="ds-section">
          <h2 class="section-heading">Cards</h2>
          <div class="cards-grid">
            <AppCard variant="default">
              <h3 class="card-heading">Default Card</h3>
              <p class="card-desc">Fondo blanco basico con borde sutil. Usado para contenido secundario.</p>
            </AppCard>
            
            <AppCard variant="elevated">
              <h3 class="card-heading">Elevated Card</h3>
              <p class="card-desc">Sombra pronunciada. Usado para resaltar elementos importantes como planes.</p>
            </AppCard>
            
            <AppCard variant="glass" class="glass-card">
              <div class="glass-card-content">
                <h3 class="card-heading">Glass Card</h3>
                <p class="card-desc">Efecto translúcido con blur de fondo. Requiere un fondo con color o patrón detras para notar el efecto.</p>
              </div>
            </AppCard>
          </div>
        </section>

      </main>
    </div>
  </div>
</template>

<script setup>
import AppNavbar from '../components/sections/AppNavbar.vue';
import AppButton from '../components/ui/AppButton.vue';
import AppInput from '../components/ui/AppInput.vue';
import AppBadge from '../components/ui/AppBadge.vue';
import AppCard from '../components/ui/AppCard.vue';
</script>

<style scoped>
.ds-layout {
  min-height: 100vh;
  background-color: var(--color-bg);
}

.ds-container {
  padding-top: calc(var(--navbar-height) + var(--space-8));
  display: flex;
  flex-direction: column;
  max-width: 1440px;
  margin: 0 auto;
  width: 100%;
}

@media (min-width: 768px) {
  .ds-container {
    flex-direction: row;
  }
}

.ds-sidebar {
  width: 100%;
  flex-shrink: 0;
  padding: var(--space-6);
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-surface);
  z-index: 10;
}

@media (min-width: 768px) {
  .ds-sidebar {
    width: 256px;
    padding: var(--space-8);
    border-bottom: none;
    border-right: 1px solid var(--color-border);
    min-height: 100vh;
    position: sticky;
    top: var(--navbar-height);
  }
}

.ds-sidebar-title {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-6);
  color: var(--color-text-primary);
}

.secondary-title {
  margin-top: var(--space-8);
  margin-bottom: var(--space-4);
}

.ds-sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ds-nav-link {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
  transition: all var(--transition-fast);
  text-decoration: none;
}

.ds-nav-link:hover {
  background-color: var(--color-primary-50);
  color: var(--color-primary-700);
}

.ds-main {
  flex: 1;
  padding: var(--space-6);
  max-width: 960px;
  margin: 0 auto;
  width: 100%;
}

@media (min-width: 768px) {
  .ds-main {
    padding: var(--space-12);
  }
}

@media (min-width: 1024px) {
  .ds-main {
    padding: var(--space-16);
  }
}

.ds-header {
  margin-bottom: var(--space-16);
}

.ds-page-title {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-3xl);
  margin-bottom: var(--space-4);
  color: var(--color-text-primary);
}

@media (min-width: 768px) {
  .ds-page-title {
    font-size: var(--font-size-4xl);
  }
}

.ds-page-desc {
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
}

@media (min-width: 768px) {
  .ds-page-desc {
    font-size: var(--font-size-lg);
  }
}

.ds-section {
  margin-bottom: var(--space-20);
}

.section-heading {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-8);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.subsection-heading {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.color-group {
  margin-bottom: var(--space-12);
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
  gap: var(--space-4);
}

.feedback-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.color-swatch-container {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.color-swatch {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  border: 1px solid rgba(0,0,0,0.05);
  box-shadow: var(--shadow-sm);
}

.feedback-grid .color-swatch {
  width: 64px;
}

.color-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  text-align: center;
  font-family: monospace;
}

.type-group {
  margin-bottom: var(--space-12);
}

.type-samples {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.type-sample {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
}

.type-label {
  width: 64px;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.type-heading {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
}

.type-body {
  font-family: var(--font-family-body);
}

.component-group {
  display: flex;
  flex-direction: column;
}

.mt-8 {
  margin-top: var(--space-8);
}

.component-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-muted);
  margin-bottom: var(--space-4);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
}

.component-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  align-items: center;
}

.inputs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  max-width: 768px;
}

@media (min-width: 768px) {
  .inputs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

@media (min-width: 768px) {
  .cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.card-heading {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-2);
}

.card-desc {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.glass-card {
  position: relative;
  overflow: hidden;
  background-color: var(--color-primary-50);
}

@media (min-width: 768px) {
  .glass-card {
    grid-column: span 2;
  }
}

.glass-card-content {
  position: relative;
  z-index: 10;
}
</style>
