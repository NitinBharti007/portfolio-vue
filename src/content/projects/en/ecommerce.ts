import type { ProjectContent } from "../../types";

export default {
  title: "Quicko",
  theme: "dark",
  tags: ["react", "node", "mongodb", "redux", "tailwind", "stripe"],
  live: "https://quicko.vercel.app",
  description:
    "Quicko is a full-stack e-commerce platform designed to deliver a complete and reliable online shopping experience.<br/><br/>The application combines customer-facing commerce flows with powerful administration tools, secure payment processing, responsive design, and scalable MERN-stack architecture.",
  components: [
    {
      type: "list",
      props: {
        title: "Platform Features",
        size: "lg",
        items: [
          "Built secure customer authentication, product discovery, shopping-cart management, checkout, and order-tracking experiences.",
          "Integrated Stripe for secure online payments while also supporting cash-on-delivery ordering workflows.",
          "Developed a comprehensive admin dashboard for managing products, categories, inventory, customers, and orders.",
          "Implemented role-based access control to protect administrative operations and separate customer and management experiences.",
          "Designed a mobile-first interface with Tailwind CSS for smooth usability across desktop, tablet, and mobile devices.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Engineering Highlights",
        size: "lg",
        items: [
          "Developed the platform with React.js, Node.js, Express.js, and MongoDB using a maintainable full-stack architecture.",
          "Used Redux Toolkit for predictable application state and efficient coordination between authentication, cart, product, and order flows.",
          "Built RESTful APIs and used Axios for structured communication between the frontend and backend services.",
          "Created reusable React components and organized business logic to keep the codebase scalable and easier to extend.",
          "Deployed the frontend on Vercel and the backend on Render with continuous deployment workflows for reliable releases.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
