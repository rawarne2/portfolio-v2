import { z } from 'zod';

const nonEmptyString = z.string().min(2, "String must be at least 2 characters");
const urlString = z.string().url("Must be a valid URL").max(200, "URL must not exceed 200 characters");

export const DeepDiveMetricSchema = z.object({
    value: z.string().max(20, "Metric value must not exceed 20 characters"),
    label: z.string().max(60, "Metric label must not exceed 60 characters"),
});

export const DeepDiveSchema = z.object({
    toggleLabel: z.string().max(60, "Toggle label must not exceed 60 characters").default("View Architecture & Specs"),
    metrics: z.array(DeepDiveMetricSchema).min(1).max(6),
    architecture: z.array(z.string().max(300, "Architecture bullet must not exceed 300 characters")).min(1),
    aiIntegration: z.string().max(1000, "AI integration must not exceed 1000 characters"),
});

export const ProjectSchema = z.object({
    id: z.number(),
    title: z.string().max(50, "Title must not exceed 50 characters"),
    images: z.array(z.string().max(200, "Image URL must not exceed 200 characters")),
    description: z.string().max(2000, "Description must not exceed 2000 characters"),
    technologies: z.array(z.string().max(50, "Technology must not exceed 50 characters")),
    github: z.array(urlString),
    preview: z.string().max(200, "Preview must not exceed 200 characters").optional(),
    link: urlString.optional(),
    // button text for `link` (defaults to "Visit"), e.g. "View" for a demo recording
    linkLabel: z.string().min(1).max(20).optional(),
    deepDive: DeepDiveSchema.optional(),
});

export const ExperienceSchema = z.object({
    date: nonEmptyString,
    id: z.number(),
    company: nonEmptyString,
    jobTitle: nonEmptyString,
    location: nonEmptyString,
    description: nonEmptyString,
    tools: z.array(nonEmptyString),
});

export const BlogSchema = z.object({
    id: z.number(),
    title: nonEmptyString,
    image: nonEmptyString,
    overview: nonEmptyString,
    url: urlString,
});

export const UrlsSchema = z.object({
    github: urlString,
    linkedin: urlString,
    medium: urlString.optional(),
    profilePic: urlString.optional(),
    resume: urlString.optional(),
});

export const SkillsSchema = z.object({
    "Frontend Development": z.array(nonEmptyString),
    "Backend Development": z.array(nonEmptyString),
    "DevOps & Testing": z.array(nonEmptyString),
    "Core Skills": z.array(nonEmptyString),
});

export const DataSchema = z.object({
    name: nonEmptyString,
    urls: UrlsSchema,
    aboutMeData: z.array(nonEmptyString),
    experienceData: z.array(ExperienceSchema),
    projectsData: z.array(ProjectSchema),
    blogsData: z.array(BlogSchema),
    skillsData: SkillsSchema,
});

export const SectionSchema = z.object({
    id: z.string().min(1, "ID must not be empty").max(50, "ID must not exceed 50 characters"),
    title: z.string().min(1, "Title must not be empty").max(50, "Title must not exceed 50 characters"),
});

// Derive TypeScript types from Zod schemas
export type DeepDiveType = z.infer<typeof DeepDiveSchema>;
export type ProjectType = z.infer<typeof ProjectSchema>;
export type ExperienceType = z.infer<typeof ExperienceSchema>;
export type BlogType = z.infer<typeof BlogSchema>;
export type SectionType = z.infer<typeof SectionSchema>;
export type SkillsType = z.infer<typeof SkillsSchema>;
export type UrlsType = z.infer<typeof UrlsSchema>;
export type DataType = z.infer<typeof DataSchema>;

// Section order + IDs. This one array drives both the nav (desktop and
// mobile) and the order sections render on the page (see
// app/components/sectionRegistry.ts), so the two can't drift apart.
export const sections = [
    { id: 'about-me', title: 'About' },
    { id: 'projects', title: 'Projects' },
    { id: 'experience', title: 'Experience' },
    { id: 'blogs', title: 'Blogs' },
    { id: 'skills', title: 'Skills' },
] as const satisfies readonly SectionType[];

export type SectionId = (typeof sections)[number]['id'];

// Nav links that point outside the single-page portfolio
export const externalLinks = [
    { title: 'Games 🎮', href: 'https://rashaungames.com' },
] as const;
