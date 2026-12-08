
<template>
  <section id="home" class="hero">
    <div class="container hero-container">

      <!-- Left Content -->
      <div class="hero-content">

        <div class="availability">
          <span class="status-dot"></span>
          {{ content.hero.availability }}
        </div>

        <p class="greeting">
          {{ content.hero.greeting }}
        </p>

        <h1>
          {{ content.hero.name }}
        </h1>

        <h2>
          {{ content.hero.role }}
        </h2>

        <p class="description">
          {{ content.hero.description }}
        </p>

        <!-- Action Buttons -->
        <div class="hero-buttons">

          <a href="#projects" class="btn btn-primary">
            {{ content.hero.viewProjects }}
            <span>→</span>
          </a>

          <a
            href="/files/cv.pdf"
            class="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ content.hero.downloadCV }}
            <span>↗</span>
          </a>

        </div>

        <!-- Social Links -->
        <div class="social-links">
          <a
            href="https://github.com/nphphat"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:nphphatlvdt@gmail.com">
            Email
          </a>
        </div>

      </div>

      <!-- Right Avatar -->
      <div class="hero-image">
        <div class="image-background"></div>

        <img
          src="/images/avatar/avatar.jpg"
          alt="Nguyen Phuoc Phat - Profile"
        />
      </div>

    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../../composables/useLanguage';

const { content } = useLanguage();
</script>

<style scoped>
.hero {
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: center;
  padding: 70px 0;
}

.hero-container {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  align-items: center;
  gap: 70px;
}

/* Text content */
.hero-content {
  max-width: 620px;
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 13px;
  margin-bottom: 25px;

  background: #eff6ff;
  border-radius: 30px;

  color: #2563eb;
  font-size: 13px;
  font-weight: 600;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
}

.greeting {
  color: #64748b;
  font-size: 20px;
  margin-bottom: 5px;
}

.hero-content h1 {
  font-size: clamp(36px, 5vw, 54px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -1.5px;
  color: #1e293b;
}

.hero-content h2 {
  margin-top: 15px;
  font-size: 23px;
  font-weight: 600;
  color: #2563eb;
}

.description {
  max-width: 530px;
  margin-top: 20px;

  color: #64748b;
  font-size: 16px;
  line-height: 1.8;
}

/* Buttons */
.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 30px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 13px 21px;

  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;

  transition: all 0.3s ease;
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-primary:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

.btn-outline {
  border: 1px solid #cbd5e1;
  color: #334155;
}

.btn-outline:hover {
  border-color: #2563eb;
  color: #2563eb;
}

/* Social links */
.social-links {
  display: flex;
  gap: 25px;
  margin-top: 35px;
}

.social-links a {
  color: #64748b;
  font-size: 14px;
  font-weight: 600;
}

.social-links a:hover {
  color: #2563eb;
}

/* Avatar */
.hero-image {
  position: relative;
  width: 100%;
  max-width: 340px;
  justify-self: center;
}

.hero-image img {
  position: relative;
  z-index: 1;

  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;

  border-radius: 20px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
}

.image-background {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 20px;
  left: 20px;

  background: #dbeafe;
  border-radius: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    padding: 60px 0;
  }

  .hero-container {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .hero-content {
    text-align: center;
    margin: 0 auto;
  }

  .description {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-buttons,
  .social-links {
    justify-content: center;
  }

  .hero-image {
    max-width: 260px;
  }
}

@media (max-width: 480px) {
  .hero-content h1 {
    font-size: 36px;
  }

  .hero-content h2 {
    font-size: 19px;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .btn {
    justify-content: center;
  }
}
</style>
