export interface NavItem { label: string; path: string }
export interface MetricItem { value: string; label: string }
export interface HomeAction { label: string; path: string }
export interface HomeTile { label: string; subtitle: string; path: string; image: string }
export interface SiteData {
  name: string;
  shortName: string;
  tagline: string;
  intro: string;
  welcome: string;
  keywords: string[];
  location: string;
  email: string;
  phone: string;
  profileImage: string;
  navigation: NavItem[];
  secondaryNavigation: NavItem[];
  homeActions: HomeAction[];
  homeTiles: HomeTile[];
  homeSections: string[];
  metrics: MetricItem[];
}
export interface LinksData {
  linkedin: string;
  github: string;
  googleScholar: string;
  orcid: string;
  esiSba: string;
  facultyProfile: string;
  fablab: string;
  virtualTour: string;
  webpage: string;
}
export interface EducationItem { degree: string; institution: string; period: string; detail: string; advisor: string }
export interface ExperienceItem { title: string; period: string; details: string[] }
export interface AboutData {
  summary: string;
  position: string;
  researchGroup: string;
  researchInterests: string[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: string[];
  languages: {name:string;level:string}[];
  hobbies: string[];
  training?: { title:string; period:string; location:string; description:string }[];
}
export interface ResearchItem { title:string; problem:string; approach:string; results:string; publication:string; codeDemo:string }
export interface ResearchTheme { theme:string; summary:string; items:ResearchItem[] }
export interface Publication { title:string; authors:string[]; venue:string; year:number; doi:string; pdf:string; googleScholar:string; tags:string[] }
export interface Project { title:string; category:string; description:string; image:string; video:string; link:string; tags:string[]; featured:boolean }
export interface BlogPost { slug:string; title:string; excerpt:string; date:string; updated:string; status:'draft'|'published'; category:string; tags:string[]; readingMinutes:number; featured:boolean; cover:string; content:string; sourcePath:string; assetDirectory:string }

export interface TeachingResource { name:string; url:string; sourcePath:string }
export interface TeachingModule {
  slug:string;
  title:string;
  shortTitle:string;
  code:string;
  order:number;
  level:string;
  semester:string;
  excerpt:string;
  content:string;
  sourcePath:string;
  assetDirectory:string;
  resources:TeachingResource[];
}
export interface HonorItem {
  title:string;
  year:number;
  category:string;
  location:string;
  organization:string;
  description:string;
}
export interface StudentProject {
  slug:string;
  title:string;
  excerpt:string;
  date:string;
  status:'draft'|'published';
  category:string;
  tags:string[];
  featured:boolean;
  cover:string;
  youtube:string;
  projectLink:string;
  content:string;
  sourcePath:string;
  assetDirectory:string;
}
