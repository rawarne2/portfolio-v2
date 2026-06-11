'use client';
import React from 'react';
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
      Boolean(project.deepDive)
  );
  const standardProjects = projects.filter((project) => !project.deepDive);
  const featuredProjects = standardProjects.slice(0, FEATURED_COUNT);
  const moreProjects = standardProjects.slice(FEATURED_COUNT);

  return (
    <SectionShell id='projects' title='Projects' sectionRef={sectionRef}>
      <div className='flex flex-col gap-6'>
        {deepDiveProjects.map((project) => (
          <DeepDiveCard key={project.id} project={project} />
        ))}

        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} featured />
        ))}

        {moreProjects.length > 0 && (
          <div className='mt-4'>
            <h3 className='mb-6 text-center font-display text-xl font-semibold text-slate-200'>
              More Projects
            </h3>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              {moreProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </SectionShell>
  );
};
