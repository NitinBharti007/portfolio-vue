import type { ProjectContent } from "../../types";

export default {
  title: "ZenHR",
  theme: "dark",
  tags: ["softr", "airtable"],
  live: "https://zenhr.softr.app",
  description:
    "ZenHR is a centralized internal HR management platform created to simplify everyday people operations.<br/><br/>Built with Softr and an Airtable-backed database, it brings employee records, leave, payroll, expenses, onboarding, company policies, documents, and performance workflows into one accessible system.",
  components: [
    {
      type: "list",
      props: {
        title: "HR Operations",
        size: "lg",
        items: [
          "Created a centralized employee directory for maintaining personal details, job information, documents, and employment records.",
          "Built leave-request, payroll-viewing, and expense-submission workflows that give employees convenient self-service access.",
          "Organized onboarding, offboarding, company policies, performance tracking, salary records, and document management in one portal.",
          "Designed separate Admin and Employee dashboards so each user sees the information and actions relevant to their role.",
          "Added activity tracking and clear operational views to help administrators monitor requests, records, and ongoing HR tasks.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Solution Approach",
        size: "lg",
        items: [
          "Used Softr to rapidly build responsive interfaces and business workflows without sacrificing usability or information structure.",
          "Structured Airtable as the operational data layer for employees, leave, payroll, expenses, policies, documents, and performance records.",
          "Configured role-based permissions to protect sensitive HR data and provide appropriate access for administrators and employees.",
          "Automated repeatable onboarding and offboarding checklists to reduce manual coordination and improve process consistency.",
          "Designed the system as a practical internal tool that improves visibility, employee access, and day-to-day HR efficiency.",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
