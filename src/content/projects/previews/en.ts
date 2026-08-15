import thumbnailVynema from "../../../assets/thumbnails/vynema.svg";
import thumbnailFormeFitness from "../../../assets/thumbnails/forme-fitness.svg";
import thumbnailEcommerce from "../../../assets/thumbnails/quicko.svg";
import thumbnailZenhr from "../../../assets/thumbnails/zenhr.svg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Vynema",
    slug: "vynema",
    thumbnail: thumbnailVynema,
    description: "Real-time synchronized watch-party platform",
  },
  {
    title: "Forme Fitness",
    slug: "forme-fitness",
    thumbnail: thumbnailFormeFitness,
    description: "Fitness and wellness SaaS in active development",
  },
  {
    title: "Quicko",
    slug: "ecommerce",
    thumbnail: thumbnailEcommerce,
    description: "Full-stack MERN e-commerce platform",
  },
  {
    title: "ZenHR",
    slug: "zenhr",
    thumbnail: thumbnailZenhr,
    description: "Centralized no-code HR operations portal",
  },
] as const satisfies ProjectPreview[];
