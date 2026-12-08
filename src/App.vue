<template>
  <div>
    <Navbar />

    <HomePage />

    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/layout/Navbar.vue';
import Footer from './components/layout/Footer.vue';
import HomePage from './pages/homePage.vue';
</script>