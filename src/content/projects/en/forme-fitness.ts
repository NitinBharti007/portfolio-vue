import type { ProjectContent } from "../../types";

export default {
  title: "Forme Fitness",
  theme: "dark",
  tags: ["next", "react", "typescript", "supabase", "postgresql", "tailwind", "shadcn", "vercel"],
  live: "https://forme-fitness.vercel.app",
  description:
    "Forme Fitness is a full-stack personal fitness and wellness platform currently in active development.<br/><br/>The product brings workout planning, nutrition tracking, progress monitoring, and personal fitness management into one scalable experience built for real users rather than as a UI-only prototype.",
  components: [
    {
      type: "list",
      props: {
        title: "Product Scope",
        size: "lg",
        items: [
          "Personalized workout plans, exercise guidance, gym-session logging, and workout history.",
          "Diet and meal planning, daily nutrition tracking, recipes, and food-management workflows.",
          "Body weight, measurements, fitness goals, progress history, and private progress-media uploads.",
          "User profiles, preferences, multiple application themes, and responsive desktop and mobile experiences.",
          "Secure authentication, protected routes, Supabase Storage, and production-oriented data access.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Engineering Approach",
        size: "lg",
        items: [
          "Building the application with feature-based architecture, reusable components, and shared TypeScript types and schemas.",
          "Using PostgreSQL Row Level Security, database migrations, maintainable data-access layers, and separate local and hosted staging environments.",
          "Developing the product with Next.js, React, TypeScript, Supabase, Tailwind CSS, shadcn/ui, and Vercel deployment workflows.",
          "Currently refining the foundation, authentication flow, database architecture, user settings, theming system, responsive layouts, and environment strategy.",
          "Upcoming work expands workout, nutrition, exercise, and progress-tracking features and connects the remaining interfaces to production-ready Supabase data flows.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
