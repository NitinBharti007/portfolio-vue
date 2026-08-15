export const social = [
  { url: "mailto:dev.nitin63@gmail.com", name: "mail" },
  { url: "https://github.com/NitinBharti007", name: "github" },
] as const satisfies { url: string; name: "mail" | "github" }[];
