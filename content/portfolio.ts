import type {
  CtaLink,
  ExperienceItem,
  Metric,
  NavItem,
  ProjectItem,
  SocialLink,
  SkillGroup
} from "@/types";

export const navigation: NavItem[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

export const metrics: Metric[] = [
  { value: "6+", label: "years of Android engineering across regulated and customer-facing products" },
  { value: "3", label: "organisation types across banking, insurance, consulting, and freelance delivery" },
  { value: "10+", label: "customer-facing modules delivered across onboarding, servicing, payments, and support flows" }
];

export const heroFocusAreas = [
  "Secure onboarding and account-servicing mobile journeys",
  "Card, claims, renewal, payments, and customer-support Android flows",
  "Architecture, code reviews, engineering quality, and scalable delivery"
];

export const heroActions: CtaLink[] = [
  { label: "View experience", href: "#experience" },
  { label: "Contact me", href: "#contact" }
];

export const experiences: ExperienceItem[] = [
  {
    period: "Jan 2026 - Present",
    title: "Associate Engineer, Android Banking Technology",
    company: "Current Banking Employer",
    summary:
      "Currently working in a banking technology role in Bengaluru, focused on Android engineering for secure, reliable, and customer-facing mobile journeys.",
    outcomes: [
      "Contributing to secure onboarding and verification-related Android flows without exposing internal product, market, or implementation details.",
      "Supporting Android architecture decisions with a focus on scalable implementation, maintainability, and strong engineering structure for regulated mobile flows.",
      "Contributing to release readiness, quality checks, and deployment coordination for stable customer-facing application updates."
    ]
  },
  {
    period: "Apr 2024 - Jan 2026",
    title: "Associate Software Engineer Android",
    company: "Previous Banking Employer",
    summary:
      "Worked in a banking Android role building and modernizing customer-facing card servicing and digital banking experiences.",
    outcomes: [
      "Modernized a legacy card-servicing Android experience using an internal design system and improved UI consistency for customers.",
      "Built service-change journeys that simplified eligible customer requests through clearer Android flows and API-backed interactions.",
      "Provided detailed code review analysis and architectural suggestions to continuously raise code quality across squad delivery."
    ]
  },
  {
    period: "May 2023 - Apr 2024",
    title: "Senior Software Development Engineer (Android)",
    company: "Digital Product Consultancy",
    summary:
      "Led Android delivery for client-facing insurance and service modules while coordinating implementation, review, and release readiness.",
    outcomes: [
      "Built insurance-service modules across claims, reporting, wellness, renewal, ordering, and payment-related journeys.",
      "Integrated payment-related Android flows in coordination with external SDK and product stakeholders.",
      "Mentored junior developers, ran code reviews, supported reporting, and helped maintain efficient project workflows."
    ]
  },
  {
    period: "May 2020 - Apr 2024",
    title: "Software Engineer (Android)",
    company: "Digital Product Consultancy",
    summary:
      "Progressed through core Android engineering responsibilities while contributing to client-facing mobile products in insurance and digital services.",
    outcomes: [
      "Translated product requirements into production-ready Android features with a focus on reliability and maintainable code.",
      "Helped strengthen delivery quality across releases through hands-on development, testing support, and team collaboration.",
      "Built a strong base in full-cycle Android implementation across real client projects before moving into a senior ownership role."
    ]
  },
  {
    period: "Aug 2019 - Dec 2023",
    title: "Freelance Android Developer",
    company: "Freelance",
    summary:
      "Worked independently on Android development projects in parallel, delivering app features, fixes, and practical product solutions for different clients.",
    outcomes: [
      "Handled Android feature development and customization work across freelance assignments.",
      "Adapted quickly to different product needs, codebases, and timelines while keeping delivery quality consistent.",
      "Built practical experience working directly with varied business requirements outside a single long-term product team."
    ]
  }
];

export const projects: ProjectItem[] = [
  {
    title: "Secure Mobile Onboarding Flow",
    category: "Banking Android",
    description:
      "Contributed to secure onboarding-related Android journeys with a focus on reliability, maintainable implementation, and careful handling of customer-facing states.",
    impact: "Supports trust-critical regulated flows where reliability, quality, and controlled release readiness are important.",
    stack: ["Kotlin", "Android", "Architecture", "Code Reviews", "Secure UX"]
  },
  {
    title: "Card Servicing UI Modernisation",
    category: "Banking Android",
    description:
      "Modernized a legacy card-servicing Android flow using design-system patterns, improving consistency and maintainability across customer interactions.",
    impact: "Improved usability, visual consistency, and long-term maintainability for a customer-facing banking journey.",
    stack: ["Kotlin", "Android", "Design Systems", "Code Reviews", "Banking UI"]
  },
  {
    title: "Card Service Change Journey",
    category: "Banking Android",
    description:
      "Designed and delivered Android screens and service interactions for eligible customer card-service changes through a smoother digital journey.",
    impact: "Simplified a complex service journey and reduced friction in a regulated customer workflow.",
    stack: ["Kotlin", "Android Services", "API Integration", "Banking Logic", "Collaboration"]
  },
  {
    title: "Insurance Service Android Modules",
    category: "Insurance Android",
    description:
      "Led Android delivery for insurance-service modules including claims, reporting, wellness, renewal, ordering, and payment-related user journeys.",
    impact: "Expanded app capability, improved user convenience, and supported operational goals through multiple customer-facing insurance modules.",
    stack: ["Kotlin", "Android", "SDK Integration", "Wellness Flows", "Insurance Apps"]
  },
  {
    title: "Engineering Quality and Release Readiness",
    category: "Cross-functional Leadership",
    description:
      "Drove code review quality through detailed analysis, architectural suggestions, and practical quality gates while supporting release readiness.",
    impact: "Improved code health, reduced avoidable defects, and supported smoother application releases without exposing internal release processes.",
    stack: ["Code Reviews", "Release Readiness", "Quality Analysis", "Architecture Suggestions", "CI/CD"]
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Android Core",
    items: ["Android Development", "Kotlin", "Android UI", "Jetpack Components", "REST APIs", "Feature Delivery"]
  },
  {
    title: "Architecture",
    items: ["Clean Architecture", "Modularization", "MVVM", "Scalable Flows", "Reusable Components", "Maintainable Code"]
  },
  {
    title: "Testing & Quality",
    items: ["Android Testing", "Espresso", "JUnit", "Mockito", "Code Reviews", "Secure Coding"]
  },
  {
    title: "Domain Experience",
    items: ["Secure Onboarding", "Banking Apps", "Card Servicing", "Insurance Modules", "Payment Flows", "Renewal Journeys"]
  },
  {
    title: "Tools & Platforms",
    items: ["AWS Developer Associate", "GitHub", "Jira", "Azure DevOps", "Cross-team Delivery", "Code Review Ownership"]
  }
];

export const aboutParagraphs = [
  "I am an Android engineer based in Bengaluru, currently working in banking technology after prior experience across banking, insurance, consulting, and freelance Android delivery.",
  "I enjoy turning product requirements, wireframes, and service workflows into stable Android features that are easy to use and resilient in production. My work usually sits at the intersection of user experience, engineering quality, architecture thinking, and team collaboration.",
  "Beyond writing code, I take strong ownership of engineering standards. I actively support code reviews, architectural discussions, quality checks, and release readiness while keeping public work summaries high-level and non-confidential."
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayan-kumar-jana-66b551139/" }
];
