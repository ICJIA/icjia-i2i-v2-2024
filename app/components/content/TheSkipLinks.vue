<template>
  <nav class="skip-links" aria-label="Skip navigation links">
    <a 
      href="#main-content" 
      class="skip-link"
      @click="skipToMain"
    >
      Skip to main content
    </a>
    <a 
      href="#main-navigation" 
      class="skip-link"
      @click="skipToNavigation"
    >
      Skip to navigation
    </a>
    <a 
      href="#footer" 
      class="skip-link"
      @click="skipToFooter"
    >
      Skip to footer
    </a>
  </nav>
</template>

<script setup>
const getScrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

const skipToMain = (event) => {
  event.preventDefault();
  const mainContent = document.getElementById('main-content');
  if (mainContent) {
    mainContent.focus();
    mainContent.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  }
};

const skipToNavigation = (event) => {
  event.preventDefault();
  const navigation = document.getElementById('main-navigation');
  if (navigation) {
    navigation.focus();
    navigation.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  }
};

const skipToFooter = (event) => {
  event.preventDefault();
  const footer = document.getElementById('footer');
  if (footer) {
    footer.focus();
    footer.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  }
};
</script>

<style scoped>
.skip-links {
  position: absolute;
  top: -100px;
  left: 0;
  z-index: 10000;
  width: 100%;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: 8px;
  background: #000;
  color: #fff;
  padding: 8px 16px;
  text-decoration: none;
  font-weight: bold;
  border-radius: 4px;
  border: 2px solid #fff;
  font-size: 14px;
  z-index: 10001;
  transition: none;
}

@media (prefers-reduced-motion: no-preference) {
  .skip-link {
    transition: top 0.3s ease;
  }
}

.skip-link:focus {
  top: 8px;
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.skip-link:hover {
  background: #333;
  text-decoration: underline;
}

/* Ensure skip links appear above all other content */
.skip-link:focus,
.skip-link:active {
  position: fixed;
  top: 8px;
  left: 8px;
}
</style>
