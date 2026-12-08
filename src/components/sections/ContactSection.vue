<template>
  <section id="contact" class="contact-section">
    <div class="container">

      <!-- Section Heading -->
      <div class="section-heading">
        <span class="section-label">
          {{ content.contact.label }}
        </span>

        <h2>{{ content.contact.title }}</h2>

        <div class="heading-line"></div>

        <p class="section-description">
          {{ content.contact.description }}
        </p>
      </div>

      <!-- Contact Layout -->
      <div class="contact-grid">

        <!-- Contact Information -->
        <div class="contact-info">

          <h3>{{ content.contact.infoTitle }}</h3>

          <!-- Email -->
          <div class="contact-item">
            <div class="contact-icon">
              ✉
            </div>

            <div>
              <span>{{ content.contact.email }}</span>

              <a :href="`mailto:${contactInfo.email}`">
                {{ contactInfo.email }}
              </a>
            </div>
          </div>

          <!-- Location -->
          <div class="contact-item">
            <div class="contact-icon">
              📍
            </div>

            <div>
              <span>{{ content.contact.location }}</span>
              <strong>{{ contactInfo.location }}</strong>
            </div>
          </div>

          <!-- Social Links -->
          <div class="social-wrapper">
            <h4>{{ content.contact.socialTitle }}</h4>

            <div class="social-links">
              <a
                v-for="social in contactInfo.socialLinks"
                :key="social.id"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
              >
                {{ social.label }}
                <span>↗</span>
              </a>
            </div>
          </div>

        </div>

        <!-- Contact Form -->
        <div class="contact-form-card">

          <h3>{{ content.contact.form.title }}</h3>

          <form @submit.prevent="sendMessage">

            <div class="form-group">
              <label for="contact-name">
                {{ content.contact.form.name }}
              </label>

              <input
                id="contact-name"
                v-model.trim="form.name"
                type="text"
                :placeholder="content.contact.form.namePlaceholder"
                required
                maxlength="100"
              />
            </div>

            <div class="form-group">
              <label for="contact-email">
                {{ content.contact.form.email }}
              </label>

              <input
                id="contact-email"
                v-model.trim="form.email"
                type="email"
                :placeholder="content.contact.form.emailPlaceholder"
                required
                maxlength="254"
              />
            </div>

            <div class="form-group">
              <label for="contact-subject">
                {{ content.contact.form.subject }}
              </label>

              <input
                id="contact-subject"
                v-model.trim="form.subject"
                type="text"
                :placeholder="content.contact.form.subjectPlaceholder"
                required
                maxlength="150"
              />
            </div>

            <div class="form-group">
              <label for="contact-message">
                {{ content.contact.form.message }}
              </label>

              <textarea
                id="contact-message"
                v-model.trim="form.message"
                :placeholder="content.contact.form.messagePlaceholder"
                rows="5"
                required
                maxlength="3000"
              ></textarea>
            </div>

            <button type="submit" class="submit-button">
              {{ content.contact.form.submit }}
              <span>→</span>
            </button>

            <p class="form-note">
              {{ content.contact.form.note }}
            </p>

          </form>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue';
import { useLanguage } from '../../composables/useLanguage';
import { contactInfo } from '../../data/contact';

const { content } = useLanguage();

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
});

function sendMessage() {
  const recipient = contactInfo.email;

  const subject = encodeURIComponent(form.subject);

  const body = encodeURIComponent(
    `Name: ${form.name}\n` +
    `Email: ${form.email}\n\n` +
    `Message:\n${form.message}`
  );

  const mailtoLink =
    `mailto:${recipient}?subject=${subject}&body=${body}`;

  window.location.href = mailtoLink;
}
</script>

<style scoped>
.contact-section {
  padding: 100px 0;
  background: #f8fafc;
}

/* Section Heading */
.section-heading {
  margin-bottom: 50px;
}

.section-label {
  display: inline-block;
  margin-bottom: 10px;

  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
}

.section-heading h2 {
  color: #1e293b;
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -1px;
}

.heading-line {
  width: 55px;
  height: 4px;
  margin-top: 15px;

  background: #2563eb;
  border-radius: 10px;
}

.section-description {
  max-width: 650px;
  margin-top: 20px;

  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

/* Contact Layout */
.contact-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 40px;

  align-items: start;
}

/* Contact Information */
.contact-info {
  padding: 30px;

  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
}

.contact-info h3,
.contact-form-card h3 {
  margin-bottom: 28px;

  color: #1e293b;
  font-size: 20px;
  font-weight: 700;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 15px;

  margin-bottom: 25px;
}

.contact-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;
  flex-shrink: 0;

  background: #eff6ff;
  border-radius: 12px;

  font-size: 20px;
}

.contact-item div:last-child {
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
}

.contact-item span {
  color: #94a3b8;
  font-size: 12px;
}

.contact-item a,
.contact-item strong {
  overflow-wrap: anywhere;

  color: #334155;
  font-size: 14px;
  font-weight: 600;
}

.contact-item a:hover {
  color: #2563eb;
}

/* Social Links */
.social-wrapper {
  margin-top: 35px;
  padding-top: 25px;

  border-top: 1px solid #e2e8f0;
}

.social-wrapper h4 {
  margin-bottom: 15px;

  color: #334155;
  font-size: 14px;
  font-weight: 700;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 10px 14px;

  background: #f1f5f9;
  border-radius: 8px;

  color: #475569;
  font-size: 13px;
  font-weight: 600;

  transition: all 0.2s ease;
}

.social-link:hover {
  background: #eff6ff;
  color: #2563eb;
}

/* Contact Form */
.contact-form-card {
  padding: 35px;

  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;

  box-shadow: 0 8px 25px rgba(15, 23, 42, 0.04);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;

  margin-bottom: 20px;
}

.form-group label {
  color: #334155;
  font-size: 13px;
  font-weight: 600;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 13px 15px;

  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;

  color: #1e293b;
  font-family: inherit;
  font-size: 14px;

  outline: none;
  transition: border-color 0.2s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #2563eb;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #94a3b8;
}

.form-group textarea {
  resize: vertical;
  min-height: 130px;
}

.submit-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  padding: 13px 24px;

  background: #2563eb;
  border: none;
  border-radius: 8px;

  color: white;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;

  cursor: pointer;
  transition: background 0.2s ease;
}

.submit-button:hover {
  background: #1d4ed8;
}

.submit-button span {
  font-size: 18px;
}

.form-note {
  margin-top: 15px;

  color: #94a3b8;
  font-size: 12px;
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 768px) {
  .contact-section {
    padding: 75px 0;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .section-heading h2 {
    font-size: 30px;
  }
}

@media (max-width: 480px) {
  .contact-section {
    padding: 60px 0;
  }

  .contact-info,
  .contact-form-card {
    padding: 22px;
  }

  .contact-info h3,
  .contact-form-card h3 {
    font-size: 18px;
  }

  .submit-button {
    width: 100%;
  }
}
</style>