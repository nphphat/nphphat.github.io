
<template>
  <section id="projects" class="projects-section">
    <div class="container">

      <!-- Section Heading -->
      <div class="section-heading">
        <span class="section-label">
          {{ content.projects.label }}
        </span>

        <h2>{{ content.projects.title }}</h2>

        <div class="heading-line"></div>

        <p class="section-description">
          {{ content.projects.description }}
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid">

        <article
          v-for="project in projects"
          :key="project.id"
          class="project-card"
        >

          <!-- Project Image -->
          <div class="project-image">

            <img
              :src="project.image"
              :alt="content.projects.items[project.id].title"
              loading="lazy"
            />

            <span
              v-if="project.featured"
              class="featured-badge"
            >
              {{ content.projects.featured }}
            </span>

          </div>

          <!-- Project Information -->
          <div class="project-content">

            <span class="project-category">
              {{ content.projects.items[project.id].category }}
            </span>

            <h3>
              {{ content.projects.items[project.id].title }}
            </h3>

            <p class="project-description">
              {{ content.projects.items[project.id].description }}
            </p>

            <!-- Technologies -->
            <div class="technology-list">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="technology-tag"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Project Links -->
            <div
              v-if="project.github || project.demo"
              class="project-links"
            >

              <a
                v-if="project.github"
                :href="project.github"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                {{ content.projects.viewCode }}
                <span>↗</span>
              </a>

              <a
                v-if="project.demo"
                :href="project.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                {{ content.projects.liveDemo }}
                <span>↗</span>
              </a>

            </div>

          </div>

        </article>

      </div>

    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';
import { projects } from '../../data/projects';

const { content } = useLanguage();
</script>

<style scoped>
.projects-section {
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

.section-description {
  max-width: 650px;
  margin-top: 20px;

  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}

/* Project Card */
.project-card {
  overflow: hidden;

  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;

  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-6px);

  box-shadow: 0 15px 35px rgba(15, 23, 42, 0.08);
}

/* Project Image */
.project-image {
  position: relative;
  overflow: hidden;

  width: 100%;
  aspect-ratio: 16 / 9;

  background: #e2e8f0;
}

.project-image img {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;

  transition: transform 0.4s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.04);
}

.featured-badge {
  position: absolute;
  top: 15px;
  left: 15px;

  padding: 7px 12px;

  background: #2563eb;
  border-radius: 6px;

  color: white;
  font-size: 11px;
  font-weight: 700;
}

/* Project Content */
.project-content {
  padding: 25px;
}

.project-category {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.project-content h3 {
  margin-top: 10px;

  color: #1e293b;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.5;
}

.project-description {
  margin-top: 12px;

  color: #64748b;
  font-size: 14px;
  line-height: 1.8;

  min-height: 100px;
}

/* Technology Tags */
.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  margin-top: 20px;
}

.technology-tag {
  padding: 6px 10px;

  background: #f1f5f9;
  border-radius: 6px;

  color: #475569;
  font-size: 12px;
  font-weight: 600;
}

/* Project Links */
.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;

  margin-top: 22px;
  padding-top: 18px;

  border-top: 1px solid #e2e8f0;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  color: #2563eb;
  font-size: 13px;
  font-weight: 700;

  transition: color 0.2s ease;
}

.project-link:hover {
  color: #1d4ed8;
}

/* Responsive */
@media (max-width: 768px) {
  .projects-section {
    padding: 75px 0;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .section-heading {
    margin-bottom: 35px;
  }

  .section-heading h2 {
    font-size: 30px;
  }

  .project-description {
    min-height: auto;
  }
}

@media (max-width: 480px) {
  .projects-section {
    padding: 60px 0;
  }

  .project-content {
    padding: 20px;
  }

  .project-content h3 {
    font-size: 17px;
  }
}
</style>
