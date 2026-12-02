export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  serviceSlug?: string;
  video?: string;
  city?: string;
  neighborhood?: string;
}
