
import { ref, computed } from 'vue';

import en from '../locales/en';
import vi from '../locales/vi';

// Shared language state
const language = ref('EN');

// Get content based on selected language
const content = computed(() => {
  return language.value === 'EN' ? en : vi;
});

// Change language
const setLanguage = (lang) => {
  language.value = lang;
};

export function useLanguage() {
  return {
    language,
    content,
    setLanguage
  };
}
