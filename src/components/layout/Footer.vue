
<template>
  <footer class="site-footer">

    <div class="container">

      <div class="footer-main">

        <!-- Brand -->
        <div class="footer-brand">

          <a href="#home" class="footer-logo">
            PHAT<span>.</span>
          </a>

          <p>
            {{ content.footer.description }}
          </p>

          <div class="footer-socials">
            <a
              v-for="social in contactInfo.socialLinks"
              :key="social.id"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.label"
            >
              {{ social.label }}
              <span>↗</span>
            </a>
          </div>

        </div>

        <!-- Quick Navigation -->
        <div class="footer-navigation">

          <h3>{{ content.footer.navigation }}</h3>

          <nav>
            <a
              v-for="link in footerLinks"
              :key="link.id"
              :href="`#${link.id}`"
            >
              {{ content.footer.links[link.key] }}
            </a>
          </nav>

        </div>

      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">

        <p>
          © {{ currentYear }} Nguyen Phuoc Phat.
          {{ content.footer.copyright }}
        </p>

        <a href="#home" class="back-to-top">
          {{ content.footer.backToTop }}
          <span>↑</span>
        </a>

      </div>

    </div>

  </footer>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { contactInfo } from '../../data/contact';

const { content } = useLanguage();

const currentYear = new Date().getFullYear();

const footerLinks = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'experience', key: 'experience' },
  { id: 'contact', key: 'contact' }
];
</script>

<style scoped>
.site-footer {
  padding: 65px 0 25px;
  background: #0f172a;
  color: white;
}

/* Footer Main */
.footer-main {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 60px;

  padding-bottom: 45px;
}

/* Brand */
.footer-logo {
  display: inline-block;

  color: white;
  font-size: 27px;
  font-weight: 800;
  letter-spacing: -1px;
}

.footer-logo span {
  color: #3b82f6;
}

.footer-brand p {
  max-width: 400px;
  margin-top: 15px;

  color: #94a3b8;
  font-size: 14px;
  line-height: 1.8;
}

.footer-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;

  margin-top: 22px;
}

.footer-socials a {
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 600;

  transition: color 0.2s ease;
}

.footer-socials a:hover {
  color: #60a5fa;
}

/* Navigation */
.footer-navigation h3 {
  margin-bottom: 20px;

  color: white;
  font-size: 16px;
  font-weight: 700;
}

.footer-navigation nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.footer-navigation a {
  color: #94a3b8;
  font-size: 14px;

  transition: color 0.2s ease;
}

.footer-navigation a:hover {
  color: #60a5fa;
}

/* Footer Bottom */
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  padding-top: 25px;

  border-top: 1px solid #334155;
}

.footer-bottom p {
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.6;
}

.back-to-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: #cbd5e1;
  font-size: 13px;
  font-weight: 600;

  transition: color 0.2s ease;
}

.back-to-top:hover {
  color: #60a5fa;
}

/* Responsive */
@media (max-width: 768px) {
  .site-footer {
    padding-top: 50px;
  }

  .footer-main {
    grid-template-columns: 1fr;
    gap: 35px;

    padding-bottom: 35px;
  }
}

@media (max-width: 480px) {
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .footer-navigation nav {
    gap: 15px;
  }
}
</style>
