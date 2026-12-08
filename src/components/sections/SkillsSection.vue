
<template>
  <section id="skills" class="skills-section">
    <div class="container">

      <!-- Section Heading -->
      <div class="section-heading">
        <span class="section-label">
          {{ content.skills.label }}
        </span>

        <h2>{{ content.skills.title }}</h2>

        <div class="heading-line"></div>

        <p class="section-description">
          {{ content.skills.description }}
        </p>
      </div>

      <!-- Skills Grid -->
      <div class="skills-grid">

        <div
          v-for="category in skillCategories"
          :key="category.id"
          class="skill-card"
        >

          <!-- Card Header -->
          <div class="skill-card-header">
            <div class="category-icon">
              {{ categoryIcons[category.id] }}
            </div>

            <h3>
              {{ content.skills.categories[category.id] }}
            </h3>
          </div>

          <!-- Skill Tags -->
          <div class="skill-list">
            <span
              v-for="skill in category.skills"
              :key="skill"
              class="skill-tag"
            >
              {{ skill }}
            </span>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { skillCategories } from '../../data/skill';

const { content } = useLanguage();

const categoryIcons = {
  programming: '💻',
  frontend: '🎨',
  backend: '⚙️',
  database: '🗄️',
  ai: '🤖',
  tools: '🛠️'
};
</script>

<style scoped>
.skills-section {
  padding: 100px 0;
  background: #ffffff;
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

.section-description {
  max-width: 600px;
  margin-top: 20px;

  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

/* Skills Grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

/* Skill Card */
.skill-card {
  padding: 26px;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;

  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  border-color: #bfdbfe;

  box-shadow: 0 12px 30px rgba(37, 99, 235, 0.08);
}

/* Card Header */
.skill-card-header {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 22px;
}

.category-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 45px;
  height: 45px;

  flex-shrink: 0;

  background: #eff6ff;
  border-radius: 12px;
  font-size: 21px;
}

.skill-card-header h3 {
  color: #1e293b;
  font-size: 16px;
  font-weight: 700;
}

/* Skill Tags */
.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-tag {
  display: inline-flex;
  align-items: center;

  padding: 8px 13px;

  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 7px;

  color: #475569;
  font-size: 13px;
  font-weight: 600;

  transition: all 0.25s ease;
}

.skill-tag:hover {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #2563eb;
}

/* Responsive */
@media (max-width: 900px) {
  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .skills-section {
    padding: 75px 0;
  }

  .section-heading {
    margin-bottom: 35px;
  }

  .section-heading h2 {
    font-size: 30px;
  }
}

@media (max-width: 550px) {
  .skills-section {
    padding: 60px 0;
  }

  .skills-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .skill-card {
    padding: 22px;
  }
}
</style>
