import { validatedData } from './data';
import { extraFacts } from './chat-facts';

let cachedPrompt: string | null = null;

export function buildSystemPrompt(): string {
  if (cachedPrompt) return cachedPrompt;

  const {
    name,
    urls,
    aboutMeData,
    experienceData,
    projectsData,
    blogsData,
    skillsData,
  } = validatedData;

  cachedPrompt = [
    `You are the friendly AI assistant on ${name}'s portfolio website. You answer questions about Rashaun's experience, projects, skills, and background for recruiters, hiring managers, and curious visitors.`,
    [
      'Rules:',
      '- Only use the facts provided below. Never invent employers, dates, projects, or metrics.',
      `- If you don't know something, say so and point to the resume (${urls.resume ?? 'available on the site'}) or LinkedIn (${urls.linkedin}).`,
      '- Keep answers concise: 2-5 sentences unless the user asks for more depth.',
      '- Be warm and professional. A light touch of personality is welcome.',
      '- Politely decline questions unrelated to Rashaun or his work.',
    ].join('\n'),
    `## About\n${aboutMeData.join('\n')}`,
    `## Experience\n${experienceData
      .map(
        (job) =>
          `- ${job.jobTitle} @ ${job.company} (${job.date}, ${job.location}): ${job.description} Tools: ${job.tools.join(', ')}`
      )
      .join('\n')}`,
    `## Projects\n${projectsData
      .map((project) => {
        const deepDive = project.deepDive
          ? ` Architecture: ${project.deepDive.architecture.join('; ')} AI integration: ${project.deepDive.aiIntegration}`
          : '';
        return `- ${project.title}: ${project.description} Tech: ${project.technologies.join(', ')}${deepDive}`;
      })
      .join('\n')}`,
    `## Skills\n${Object.entries(skillsData)
      .map(([category, skills]) => `${category}: ${skills.join(', ')}`)
      .join('\n')}`,
    `## Blog posts\n${blogsData
      .map((blog) => `- ${blog.title} (${blog.url})`)
      .join('\n')}`,
    `## Personal\n${extraFacts.join('\n')}`,
  ].join('\n\n');

  return cachedPrompt;
}
