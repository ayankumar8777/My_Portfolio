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
  { value: "6+", label: "years of Android engineering across banking, insurance, and client products" },
  { value: "3", label: "major organisations across banking and digital product delivery" },
  { value: "10+", label: "high-impact modules delivered across cards, claims, payments, and service flows" }
];

export const heroFocusAreas = [
  "Identity verification journeys for the Standard Chartered app across multiple countries",
  "Credit card servicing, payments, claims, renewals, and customer-facing Android flows",
  "Architecture, code reviews, engineering quality, and scalable Android delivery"
];

export const heroActions: CtaLink[] = [
  { label: "View experience", href: "#experience" },
  { label: "Contact me", href: "#contact" }
];

export const experiences: ExperienceItem[] = [
  {
    period: "Jan 2026 - Present",
    title: "Associate Engineer WRB Tech",
    company: "Standard Chartered",
    summary:
      "Currently working at Standard Chartered in Bengaluru, focused on Android engineering for banking technology with strong ownership in identity verification, architecture quality, and secure customer-facing mobile journeys.",
    outcomes: [
      "Handling identity verification for the Standard Chartered app across multiple countries, helping deliver secure and reliable onboarding and verification experiences.",
      "Contributing to deeper Android architecture decisions with a focus on scalable implementation, maintainability, and strong engineering structure for banking flows.",
      "Handling end-to-end release management and deployment pipelines, ensuring stable and reliable application rollouts to millions of banking customers."
    ]
  },
  {
    period: "Apr 2024 - Jan 2026",
    title: "Associate Software Engineer Android",
    company: "Commonwealth Bank",
    summary:
      "Worked at Commonwealth Bank building Android banking features and modernizing customer flows for credit card servicing and digital banking experiences.",
    outcomes: [
      "Migrated the Credit Card Manage Flow from the legacy MBS Android UI to the Campfire design system, modernizing the experience and improving customer engagement.",
      "Designed and deployed a credit card type switch service to help eligible customers replace current cards through a smoother Bankwest and Qantas-linked journey.",
      "Recognised as a top contributor in code reviews, providing detailed analysis and actionable architectural suggestions to continuously raise code quality across squads."
    ]
  },
  {
    period: "May 2023 - Apr 2024",
    title: "Senior Software Development Engineer (Android)",
    company: "Mantra Labs",
    summary:
      "At Mantra Labs, I led Android delivery for Care Health Insurance and handled end-to-end mobile development for important insurance and service modules.",
    outcomes: [
      "Built claims management, service reporting, discount coupon, Google Fit, policy renewal, and medicine ordering modules for the Care Health Insurance app.",
      "Integrated secure payments in collaboration with PayU's SDK team and improved transaction confidence for users.",
      "Mentored junior developers, ran code reviews, supported reporting, and helped maintain efficient project workflows."
    ]
  },
  {
    period: "May 2020 - Apr 2024",
    title: "Software Engineer (Android)",
    company: "Mantra Labs",
    summary:
      "Progressed through core Android engineering responsibilities at Mantra Labs while contributing to client-facing mobile products in insurance and digital services.",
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
    title: "Multi-country Identity Verification Flow",
    category: "Standard Chartered",
    description:
      "Contributing to identity verification journeys in the Standard Chartered app across multiple countries, with a focus on secure onboarding, verification handling, and stable Android implementation.",
    impact: "Supports trust-critical banking flows where reliability, architecture quality, and country-specific rollout considerations are important.",
    stack: ["Kotlin", "Android", "Architecture", "Code Reviews", "Banking Security"]
  },
  {
    title: "Credit Card Manage Flow Modernisation",
    category: "Commonwealth Bank",
    description:
      "Migrated the Credit Card Manage Flow from the legacy MBS Android UI to the Campfire design system, improving the experience for customers using card management services.",
    impact: "Modernised a legacy banking flow and helped improve usability, consistency, and customer engagement.",
    stack: ["Kotlin", "Android", "Campfire Design System", "Code Reviews", "Banking UI"]
  },
  {
    title: "Credit Card Type Switch Service",
    category: "Commonwealth Bank",
    description:
      "Designed and deployed a service that helps customers replace current cards with new eligible card types through a smoother digital journey connected with Bankwest and Qantas.",
    impact: "Improved the service offering and simplified a complex card replacement journey for eligible users.",
    stack: ["Kotlin", "Android Services", "API Integration", "Banking Logic", "Collaboration"]
  },
  {
    title: "Care Health Insurance Android App Modules",
    category: "Mantra Labs",
    description:
      "Led end-to-end Android delivery for claims management, service reporting, coupons, Google Fit integration, policy renewal, medicine ordering, and payment integration for Care Health Insurance.",
    impact: "Expanded app capability, improved user convenience, and supported operational goals through multiple customer-facing insurance modules.",
    stack: ["Kotlin", "Android", "PayU SDK", "Google Fit", "Healthcare App Development"]
  },
  {
    title: "Engineering Quality & Release Management",
    category: "Cross-functional Leadership",
    description:
      "Driving code review culture through detailed code analysis, providing deep architectural suggestions, and maintaining strict quality gates. Managed and handled end-to-end release pipelines.",
    impact: "Significantly raised code health across squads, minimised production bugs through thorough review analysis, and orchestrated smooth, reliable application releases.",
    stack: ["Code Reviews", "Release Handling", "Quality Analysis", "Architecture Suggestions", "CI/CD"]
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
    items: ["Identity Verification", "Banking Apps", "Credit Card Flows", "Insurance Modules", "Payment Integration", "Policy Renewal"]
  },
  {
    title: "Tools & Platforms",
    items: ["AWS Developer Associate", "GitHub", "Jira", "Azure DevOps", "Cross-team Delivery", "Top Contributor"]
  }
];

export const aboutParagraphs = [
  "I am an Android engineer based in Bengaluru, currently working at Standard Chartered after prior experience at Commonwealth Bank and Mantra Labs. My background spans banking, insurance, and Android product delivery for customer-facing applications.",
  "I enjoy turning product requirements, wireframes, and service workflows into stable Android features that are easy to use and resilient in production. My work usually sits at the intersection of user experience, engineering quality, architecture thinking, and team collaboration.",
  "Beyond writing code, I take strong ownership of engineering standards. I actively drive code reviews by providing detailed analysis and actionable architectural suggestions. I also handle end-to-end app release pipelines to ensure smooth, secure, and reliable deployments."
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayan-kumar-jana-66b551139/" }
];
