

<template>
  <section id="experience" class="experience-section">
    <div class="container">

      <!-- Section Heading -->
      <div class="section-heading">
        <span class="section-label">
          {{ content.experience.label }}
        </span>

        <h2>{{ content.experience.title }}</h2>

        <div class="heading-line"></div>

        <p class="section-description">
          {{ content.experience.description }}
        </p>
      </div>

      <!-- Experience Timeline -->
      <div class="experience-timeline">

        <article
          v-for="item in experiences"
          :key="item.id"
          class="timeline-item"
        >

          <!-- Timeline Marker -->
          <div class="timeline-marker">
            <span></span>
          </div>

          <!-- Experience Card -->
          <div class="experience-card">

            <!-- Header -->
            <div class="experience-header">

              <div>
                <h3>
                  {{ item.position[language] }}
                </h3>

                <h4>
                  {{ item.company[language] }}
                </h4>
              </div>

              <span class="experience-period">
                {{ item.period[language] }}
              </span>

            </div>

            <!-- Description -->
            <p class="section-description">
              {{ item.description[language] }}
            </p>

            <!-- Responsibilities -->
            <h5 class="project-name">
              {{ content.experience.responsibilities }}
            </h5>

            <ul class="responsibility-list">
              <li
                v-for="(responsibility, index) in item.responsibilities"
                :key="index"
              >
                {{ responsibility[language] }}
              </li>
            </ul>

            <!-- Technologies -->
            <h5 class="project-name">
              {{ content.experience.technologies }}
            </h5>

            <div class="technology-list">
              <span
                v-for="tech in item.technologies"
                :key="tech"
                class="technology-tag"
              >
                {{ tech }}
              </span>
            </div>

          </div>
        </article>

      </div>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { experiences } from '../../data/experience';

const { language, content } = useLanguage();
</script>

<style scoped>
.experience-section {
  padding: 100px 0;
  background: #ffffff;
}

/* Section Heading */
.section-heading {
  margin-bottom: 45px;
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

/* Experience Timeline */
.experience-timeline {
  position: relative;
  margin-left: 10px;
  padding-left: 35px;

  border-left: 2px solid #dbeafe;
}

.timeline-item {
  position: relative;
  margin-bottom: 35px;
}

.timeline-marker {
  position: absolute;
  top: 25px;
  left: -44px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 18px;
  height: 18px;

  background: white;
  border: 3px solid #2563eb;
  border-radius: 50%;
}

.timeline-marker span {
  width: 6px;
  height: 6px;

  background: #2563eb;
  border-radius: 50%;
}

/* Experience Card */
.experience-card {
  padding: 30px;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;

  box-shadow: 0 8px 25px rgba(15, 23, 42, 0.04);

  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.experience-card:hover {
  transform: translateY(-4px);

  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.07);
}

.experience-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
}

.experience-period {
  display: inline-block;
  margin-bottom: 12px;

  color: #2563eb;
  font-size: 13px;
  font-weight: 700;
}

.experience-header h3 {
  color: #1e293b;
  font-size: 21px;
  font-weight: 700;
}

.experience-header h4 {
  margin-top: 7px;

  color: #64748b;
  font-size: 15px;
  font-weight: 500;
}

.company-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;
  flex-shrink: 0;

  background: #eff6ff;
  border-radius: 12px;
  font-size: 22px;
}

/* Project Name */
.project-name {
  margin-top: 25px;
  padding-top: 20px;

  border-top: 1px solid #e2e8f0;

  color: #334155;
  font-size: 15px;
  font-weight: 700;
}

/* Responsibilities */
.responsibility-list {
  display: flex;
  flex-direction: column;
  gap: 12px;

  margin-top: 18px;
  padding-left: 20px;
}

.responsibility-list li {
  padding-left: 5px;

  color: #64748b;
  font-size: 14px;
  line-height: 1.8;
}

.responsibility-list li::marker {
  color: #2563eb;
}

/* Technology Tags */
.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  margin-top: 25px;
}

.technology-tag {
  padding: 7px 11px;

  background: #f1f5f9;
  border-radius: 6px;

  color: #475569;
  font-size: 12px;
  font-weight: 600;
}

/* Responsive */
@media (max-width: 768px) {
  .experience-section {
    padding: 75px 0;
  }

  .section-heading h2 {
    font-size: 30px;
  }

}

@media (max-width: 480px) {
  .experience-section {
    padding: 60px 0;
  }

  .experience-timeline {
    margin-left: 5px;
    padding-left: 25px;
  }

  .timeline-marker {
    left: -34px;
  }

  .experience-card {
    padding: 20px;
  }

  .experience-header h3 {
    font-size: 18px;
  }

  .experience-header h4 {
    font-size: 14px;
  }

  .company-icon {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
}
</style>