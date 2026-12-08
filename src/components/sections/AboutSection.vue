
<template>
  <section id="about" class="about-section">
    <div class="container">

      <!-- Section Heading -->
      <div class="section-heading">
        <span class="section-label">
          {{ content.about.label }}
        </span>

        <h2>{{ content.about.title }}</h2>

        <div class="heading-line"></div>
      </div>

      <!-- About Content -->
      <div class="about-container">

        <!-- Introduction -->
        <div class="about-content">

          <p class="about-description">
            {{ content.about.description1 }}
          </p>

          <p class="about-description">
            {{ content.about.description2 }}
          </p>

        </div>

        <!-- Education Card -->
        <div class="education-card">

          <div class="education-header">
            <div class="education-icon">
              🎓
            </div>

            <div>
              <span class="card-label">
                {{ content.about.education }}
              </span>

              <h3>
                {{ content.about.university }}
              </h3>
            </div>
          </div>

          <div class="education-details">

            <div class="detail-item">
              <span class="detail-label">
                {{ content.about.major }}
              </span>

              <span class="detail-value">
                {{ content.about.degree }}
              </span>
            </div>

            <div class="detail-item">
              <span class="detail-label">
                {{ content.about.period }}
              </span>
            </div>

          </div>

          <div class="gpa-container">
            <div>
              <span class="gpa-label">
                {{ content.about.gpa }}
              </span>

              <div class="gpa-value">
                3.64<span>/4.0</span>
              </div>
            </div>

            <div class="gpa-icon">
              ★
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';

const { content } = useLanguage();
</script>

<style scoped>
.about-section {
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
  font-size: 36px;
  font-weight: 800;
  color: #1e293b;
  letter-spacing: -1px;
}

.heading-line {
  width: 55px;
  height: 4px;
  margin-top: 15px;

  background: #2563eb;
  border-radius: 10px;
}

/* Main Layout */
.about-container {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: start;
  gap: 60px;
}

/* Introduction */
.about-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.about-description {
  color: #64748b;
  font-size: 16px;
  line-height: 1.9;
  text-align: justify;
}

/* Education Card */
.education-card {
  padding: 28px;

  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;

  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.education-header {
  display: flex;
  align-items: center;
  gap: 15px;
}

.education-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  background: #eff6ff;
  border-radius: 12px;

  font-size: 24px;
}

.card-label {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.education-header h3 {
  margin-top: 5px;
  color: #1e293b;
  font-size: 18px;
  font-weight: 700;
}

.education-details {
  display: flex;
  flex-direction: column;
  gap: 15px;

  margin-top: 25px;
  padding: 20px 0;

  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.detail-label {
  color: #64748b;
  font-size: 14px;
}

.detail-value {
  color: #334155;
  font-size: 13px;
  font-weight: 600;
}

/* GPA */
.gpa-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 22px;
}

.gpa-label {
  color: #64748b;
  font-size: 13px;
  font-weight: 500;
}

.gpa-value {
  margin-top: 4px;
  color: #2563eb;
  font-size: 32px;
  font-weight: 800;
}

.gpa-value span {
  color: #94a3b8;
  font-size: 16px;
  font-weight: 500;
}

.gpa-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  background: #eff6ff;
  border-radius: 50%;

  color: #2563eb;
  font-size: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .about-section {
    padding: 75px 0;
  }

  .about-container {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .section-heading {
    margin-bottom: 35px;
  }

  .section-heading h2 {
    font-size: 30px;
  }
}

@media (max-width: 480px) {
  .about-section {
    padding: 60px 0;
  }

  .about-description {
    font-size: 15px;
    text-align: left;
  }

  .education-card {
    padding: 22px;
  }

  .education-header h3 {
    font-size: 16px;
  }
}
</style>
