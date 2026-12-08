
<template>
  <header class="navbar">
    <nav class="navbar-container">

      <!-- Logo -->
      <a href="#home" class="logo">
        PHAT<span>.</span>
      </a>

      <!-- Desktop Navigation -->
      <div class="nav-links" :class="{ active: isMenuOpen }">

        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>

      </div>

      <!-- Right Actions -->
      <div class="nav-actions">

        <!-- Language Switch -->
        <div class="language-switch">
          <button
            :class="{ selected: language === 'EN' }"
            @click="setLanguage('EN')"
          >
            EN
          </button>

          <span>/</span>

          <button
            :class="{ selected: language === 'VI' }"
            @click="setLanguage('VI')"
          >
            VI
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <button
          class="menu-toggle"
          @click="toggleMenu"
          :aria-expanded="isMenuOpen"
          aria-label="Toggle navigation"
        >
          {{ isMenuOpen ? '✕' : '☰' }}
        </button>

      </div>

    </nav>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';

const { language, content, setLanguage } = useLanguage();

const isMenuOpen = ref(false);

const navItems = computed(() => [
  { id: 'home', label: content.value.nav.home },
  { id: 'about', label: content.value.nav.about },
  { id: 'skills', label: content.value.nav.skills },
  { id: 'projects', label: content.value.nav.projects },
  { id: 'experience', label: content.value.nav.experience },
  { id: 'contact', label: content.value.nav.contact }
]);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid #e2e8f0;
  backdrop-filter: blur(12px);
}

.navbar-container {
  width: min(90%, 1100px);
  min-height: 72px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.logo {
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -1px;
  color: #1e293b;
}

.logo span {
  color: #2563eb;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 25px;
}

.nav-links a {
  font-size: 14px;
  font-weight: 500;
  color: #475569;
  transition: color 0.3s ease;
}

.nav-links a:hover {
  color: #2563eb;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.language-switch {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #94a3b8;
}

.language-switch button {
  border: none;
  background: none;
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
}

.language-switch button.selected {
  color: #2563eb;
}

.menu-toggle {
  display: none;
  border: none;
  background: none;
  font-size: 25px;
  color: #1e293b;
}

/* Responsive */
@media (max-width: 850px) {
  .nav-links {
    gap: 14px;
  }
}

@media (max-width: 700px) {
  .navbar-container {
    min-height: 65px;
  }

  .menu-toggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 65px;
    left: 0;
    width: 100%;
    padding: 20px 5%;

    background: white;
    border-bottom: 1px solid #e2e8f0;

    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }

  .nav-links.active {
    display: flex;
  }
}
</style>
