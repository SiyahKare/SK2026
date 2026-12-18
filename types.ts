
export type Language = 'en' | 'tr' | 'ru';

export interface ProductSpec {
  label: Record<Language, string>;
  value: string;
}

export type ProductStatus = 'live' | 'building' | 'prototype' | 'concept';
export type ProductCategory = 'ai' | 'telegram' | 'web' | 'crypto' | 'security' | 'growth' | 'education';

export interface Product {
  id: string;
  name: string;
  slug: string;
  icon: string;
  category: ProductCategory;
  status: ProductStatus;
  description: Record<Language, string>;
  longDescription: Record<Language, string>;
  features: Record<Language, string[]>;
  stack: string[];
  specs: ProductSpec[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface LabProject {
  name: string;
  description: Record<Language, string>;
  stack: string;
  repoUrl: string;
  demoUrl?: string;
}

export interface LabGroup {
  id: string;
  title: Record<Language, string>;
  projects: LabProject[];
}

export interface NavItem {
  label: Record<Language, string>;
  path: string;
}

export interface Translation {
  heroTitle: Record<Language, string>;
  heroSub: Record<Language, string>;
  aboutTitle: Record<Language, string>;
  daoTitle: Record<Language, string>;
  investorsTitle: Record<Language, string>;
  contactTitle: Record<Language, string>;
  requestDemo: Record<Language, string>;
  learnMore: Record<Language, string>;
}
