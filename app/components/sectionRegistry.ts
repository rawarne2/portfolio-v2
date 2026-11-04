import type React from 'react';
import AboutMe from './AboutMe';
import { Blogs } from './Blogs';
import Experience from './Experience';
import { Projects } from './Projects';
import Skills from './Skills';
import type { SectionId } from '../lib/schema';

export type SectionComponent = React.FC<{
  sectionRef: React.RefObject<HTMLDivElement>;
}>;

// Keyed by section id; `Record<SectionId, …>` makes a missing entry a type
// error. Render order comes from the `sections` array, not from this map.
export const sectionComponents: Record<SectionId, SectionComponent> = {
  'about-me': AboutMe,
  projects: Projects,
  experience: Experience,
  skills: Skills,
  blogs: Blogs,
};
