'use client';
import React from 'react';
import Reveal from './Reveal';
import SectionShell from './SectionShell';
import ProjectCard from './ProjectCard';
import DeepDiveCard from './DeepDiveCard';
import { DeepDiveType, ProjectType } from '../lib/schema';
import { validatedData } from '../lib/data';

export interface ProjectProps {
  sectionRef: React.RefObject<HTMLDivElement>;
}

const FEATURED_COUNT = 4;

export const Projects: React.FC<ProjectProps> = ({ sectionRef }) => {
  const projects = validatedData.projectsData;

  const deepDiveProjects = projects.filter(
    (project): project is ProjectType & { deepDive: DeepDiveType } =>
      Boolean(project.deepDive),
  );
  const standardProjects = projects.filter((project) => !project.deepDive);
  const featuredProjects = standardProjects.slice(0, FEATURED_COUNT);
  const moreProjects = standardProjects.slice(FEATURED_COUNT);

  return (
    <SectionShell id='projects' title='Projects' sectionRef={sectionRef}>
      <div className='flex min-w-0 flex-col gap-6'>
        {deepDiveProjects.map((project) => (
          <Reveal key={project.id} className='min-w-0'>
            <DeepDiveCard project={project} />
          </Reveal>
        ))}

        {featuredProjects.map((project) => (
          <Reveal key={project.id} className='min-w-0'>
            <ProjectCard project={project} featured />
          </Reveal>
        ))}

        {moreProjects.length > 0 && (
          <div className='mt-4'>
            <Reveal>
              <h3 className='mb-6 text-center font-display text-xl font-semibold text-fg'>
                More Projects
              </h3>
            </Reveal>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              {moreProjects.map((project) => (
                <Reveal key={project.id} className='h-full'>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </SectionShell>
  );
};
