export interface Project {
  title: string;
  course: string;
  objective: string;
  tools: string[];
  description: string;
  role: string;
  outcomes: string;
  image?: string;
  link?: string;
  github?: string;
  id?: string;
  hasGallery?: boolean;
  gallery?: string[];
  presentation?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  id?: string;
  organization: string;
  date: string;
  purpose: string;
  activities: string[];
  observations: string[];
  skillsGained: string;
  reflection: string;
  image?: string;
  hasGallery?: boolean;
  gallery?: string[];
  credential?: string;
}

export interface ClubActivity {
  id: string;
  name: string;
  role: string;
  activities: string[];
  contributions: string;
  skillsDeveloped: string[];
  image?: string;
  gallery?: string[];
}

export interface Reflection {
  id?: string;
  title: string;
  description: string[];
  hasGallery?: boolean;
  gallery?: string[];
}

export interface Research {
  title: string;
  type: string;
  organizer: string;
  date: string;
  role: string;
  learnings: string;
  id?: string;
  hasGallery?: boolean;
  gallery?: string[];
}

export interface Certification {
  title: string;
  provider: string;
  date: string;
  image?: string;
}

export interface Achievement {
  title: string;
  category: string;
  description: string;
}

export interface PortfolioData {
  personalInfo: {
    fullName: string;
    studentNumber: string;
    degree: string;
    faculty: string;
    university: string;
    tagline: string;
    bio: string;
    photo: string;
  };
  about: {
    background: string[];
    interests: string[];
    careerGoals: string[];
    personalValues: string[];
    image?: string;
  };
  futureDevelopment: {
    title: string;
    description?: string;
    items: string[];
  }[];
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  clubActivities: ClubActivity[];
  research: Research[];
  certifications: Certification[];
  reflections: Reflection[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
    whatsapp: string;
    instagram: string;
  };
}
