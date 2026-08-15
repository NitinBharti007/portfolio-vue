import type { ProjectContent } from "../../types";

export default {
  title: "Vynema",
  theme: "dark",
  tags: ["next", "typescript", "supabase", "mux", "livekit", "postgresql"],
  live: "https://vynema.vercel.app",
  description:
    "Vynema is a production-minded real-time watch-party platform for synchronized video streaming.<br/><br/>It supports private rooms, synchronized playback, real-time chat, presence, reactions, YouTube playback, cloud-hosted video, and participant video calling across responsive desktop and mobile experiences.",
  components: [
    {
      type: "list",
      props: {
        title: "Engineering Highlights",
        size: "lg",
        items: [
          "Built a full-stack real-time watch-party platform with Next.js, TypeScript, Supabase, Mux, and LiveKit, supporting synchronized multi-user playback and private rooms.",
          "Engineered real-time play, pause, and seek synchronization alongside chat, presence, and reactions using Supabase Realtime while preventing playback feedback loops.",
          "Integrated cloud video upload, processing, and streaming with Mux, plus YouTube room playback and responsive media controls.",
          "Implemented Supabase Auth, PostgreSQL Row Level Security, protected routes, database migrations, and Content Security Policy rules for a production-oriented security model.",
          "Designed a cinematic desktop and mobile experience with reusable TypeScript components and maintainable feature-based architecture.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
