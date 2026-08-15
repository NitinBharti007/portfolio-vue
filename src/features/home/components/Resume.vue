<script setup lang="ts">
import Banner from "../../../components/Banner.vue";
import NotchSection from "../../../components/NotchSection.vue";

const experience = [
  {
    number: "01",
    company: "Bluespace Studio",
    location: "Agra, Uttar Pradesh",
    role: "Software Developer",
    period: "May 2025 - Present",
    highlights: [
      "Built an AI-driven school management system with React, Tailwind CSS, Supabase, and OpenAI integration.",
      "Designed scalable business applications and internal tools using the MERN stack.",
      "Used Supabase, Airtable, Softr, and Make to prototype products and automate business processes.",
      "Delivered real-world solutions that streamlined operations and improved business efficiency.",
    ],
  },
  {
    number: "02",
    company: "Ventures Grow",
    location: "Noida, Uttar Pradesh",
    role: "Full Stack Developer Intern",
    period: "October 2024 - March 2025",
    highlights: [
      "Developed responsive React applications using Tailwind CSS, JavaScript, HTML, and CSS.",
      "Improved load times, code structure, and cross-browser compatibility.",
      "Deployed and maintained production websites using FileZilla and Hostinger.",
      "Used Git and GitHub for collaboration and structured version control.",
    ],
  },
] as const;
</script>

<template>
  <section class="resume" id="experience">
    <NotchSection class="resume-notch" />

    <div class="resume-grid grid">
      <header class="resume-heading">
        <Banner class="resume-banner" copy="Career" size="sm" animated />
        <h2>Experience<br />& Education</h2>
        <p>Building AI-powered products, scalable full-stack applications, and automated business solutions.</p>
      </header>

      <div class="resume-content">
        <div class="resume-section-label">
          <span>01</span>
          <p>Professional Experience</p>
        </div>

        <div class="resume-list">
          <article v-for="item in experience" :key="item.company" class="resume-item">
            <span class="resume-item-number">{{ item.number }}</span>

            <div class="resume-item-intro">
              <h3>{{ item.role }}</h3>
              <p class="resume-company">{{ item.company }}</p>
              <p class="resume-location">{{ item.location }}</p>
              <p class="resume-period">{{ item.period }}</p>
            </div>

            <ul class="resume-highlights">
              <li v-for="highlight in item.highlights" :key="highlight">{{ highlight }}</li>
            </ul>
          </article>
        </div>

        <div class="resume-section-label resume-section-label-education">
          <span>02</span>
          <p>Education</p>
        </div>

        <article class="resume-education">
          <span class="resume-item-number">01</span>

          <div class="resume-education-title">
            <p>Bachelor of Technology</p>
            <h3>Information Technology</h3>
          </div>

          <div class="resume-education-details">
            <p>University Institute of Engineering and Technology</p>
            <p>CSJM University, Kanpur, Uttar Pradesh, India</p>
            <span>November 2020 - June 2024</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.resume {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 56px var(--space-outer) 48px;
  background-color: var(--color-beige-600);
  color: var(--color-text-400);

  &-notch {
    position: absolute;
    top: 0;
    left: 0;
    transform: translateY(-100%);
    color: var(--color-beige-600);
    --icon-color: var(--color-beige-600);
  }

  &-grid {
    position: relative;
    z-index: 1;
    row-gap: 56px;
  }

  &-heading,
  &-content {
    grid-column: 1 / 13;
  }

  &-heading {
    position: relative;
    max-width: 840px;
    padding-top: var(--space-md);

    h2 {
      font-size: clamp(38px, 13vw, var(--font-size-title-md));
      font-weight: 900;
      line-height: 0.94;
      letter-spacing: 0.01em;
    }

    > p {
      max-width: 620px;
      margin-top: var(--space-md);
      color: var(--color-text-300);
      font-size: var(--font-size-lg);
      line-height: 1.5;
    }
  }

  &-banner {
    position: absolute;
    top: 0;
    left: -8px;
    transform: translateY(-22%) rotate(-4deg);
  }

  &-content {
    min-width: 0;
  }

  &-section-label {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding-bottom: var(--space-md);
    border-bottom: var(--stroke-md) solid var(--color-text-400);

    span {
      display: grid;
      width: 32px;
      height: 32px;
      place-items: center;
      border: var(--stroke-sm) solid currentColor;
      border-radius: 50%;
      font-family: "ProFontWindows";
      font-size: var(--font-size-xs);
    }

    p {
      font-size: var(--font-size-title-xs);
      font-weight: 900;
    }

    &-education {
      margin-top: 64px;
    }
  }

  &-list {
    display: flex;
    flex-direction: column;
  }

  &-item,
  &-education {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-sm);
    padding: var(--space-lg) 0;
    border-bottom: var(--stroke-sm) solid rgba(45, 42, 36, 0.2);
  }

  &-item-number {
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    padding-top: 0;
    border: var(--stroke-sm) solid rgba(45, 42, 36, 0.24);
    border-radius: 50%;
    color: var(--color-text-300);
    font-family: "ProFontWindows";
    font-size: var(--font-size-sm);
  }

  &-item-intro,
  &-education-title {
    h3 {
      max-width: 560px;
      font-size: var(--font-size-title-sm);
      font-weight: 900;
      line-height: 1.05;
    }
  }

  &-company {
    margin-top: var(--space-sm);
    font-size: var(--font-size-lg);
    font-weight: 700;
  }

  &-location {
    margin-top: var(--space-xxs);
    color: var(--color-text-300);
  }

  &-period {
    width: fit-content;
    margin-top: var(--space-sm);
    padding: 7px 12px;
    border: var(--stroke-sm) solid rgba(45, 42, 36, 0.24);
    border-radius: 999px;
    font-family: "ProFontWindows";
    font-size: var(--font-size-sm);
  }

  &-highlights {
    grid-column: 1;
    display: grid;
    gap: var(--space-sm);
    margin-top: var(--space-sm);
    padding: 0;
    color: var(--color-text-300);
    list-style: none;

    li {
      position: relative;
      padding-left: var(--space-md);
      line-height: 1.55;

      &::before {
        content: "";
        position: absolute;
        top: 0.7em;
        left: 0;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background-color: var(--color-text-400);
      }
    }
  }

  &-education {
    position: relative;
    padding-bottom: 0;
    border-bottom: 0;

    &-title {
      > p {
        margin-bottom: var(--space-xs);
        color: var(--color-text-300);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
    }

    &-details {
      grid-column: 1;
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      margin-top: var(--space-sm);
      color: var(--color-text-300);
      font-size: var(--font-size-lg);

      span {
        width: fit-content;
        margin-top: var(--space-sm);
        color: var(--color-text-400);
        font-family: "ProFontWindows";
        font-size: var(--font-size-sm);
      }
    }
  }

  @include mixins.mq("sm") {
    &-heading h2 {
      font-size: var(--font-size-title-lg);
    }

    &-item,
    &-education {
      grid-template-columns: 42px minmax(0, 1fr);
      gap: var(--space-md);
    }

    &-item-number {
      display: block;
      width: auto;
      height: auto;
      padding-top: 5px;
      border: 0;
      border-radius: 0;
    }

    &-highlights,
    &-education-details {
      grid-column: 2;
    }
  }

  @include mixins.mq("md") {
    padding-top: 88px;
    padding-bottom: 56px;

    &-grid {
      row-gap: 80px;
    }

    &-item,
    &-education {
      grid-template-columns: 52px minmax(260px, 0.85fr) minmax(340px, 1.15fr);
      gap: var(--space-xl);
      padding: 40px 0;
    }

    &-highlights,
    &-education-details {
      grid-column: 3;
      margin-top: 0;
    }

    &-education {
      align-items: start;
    }
  }

  @include mixins.mq("lg") {
    &-heading {
      grid-column: 2 / 9;

      h2 {
        font-size: var(--font-size-title-xl);
      }
    }

    &-content {
      grid-column: 2 / 12;
    }

    &-banner {
      left: -16px;
      transform: translateY(-22%) rotate(-6deg);
    }

    &-item-intro h3,
    &-education-title h3 {
      font-size: clamp(30px, 2.5vw, 44px);
    }
  }

  @include mixins.mq("xl") {
    padding-top: 112px;
    padding-bottom: 64px;

    &-grid {
      row-gap: 96px;
    }

    &-item,
    &-education {
      grid-template-columns: 64px minmax(340px, 0.9fr) minmax(460px, 1.1fr);
      gap: var(--space-xxl);
      padding: 48px 0;
    }
  }
}
</style>
