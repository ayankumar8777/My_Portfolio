export type NavItem = {
  label: string;
  href: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type ExperienceItem = {
  period: string;
  title: string;
  company: string;
  summary: string;
  outcomes: string[];
};

export type ProjectItem = {
  title: string;
  category: string;
  description: string;
  impact: string;
  stack: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type SocialLink = {
  label: string;
  href: string;
};
