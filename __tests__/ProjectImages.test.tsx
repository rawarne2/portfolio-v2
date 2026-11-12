import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProjectImages } from '../app/components/ProjectCard';
import { ProjectType } from '../app/lib/schema';

const project: ProjectType = {
  id: 5,
  title: 'Preferences Game',
  description: 'A party game.',
  technologies: ['React'],
  github: ['https://github.com/rawarne2/rashaun-games'],
  images: [
    'https://example.com/preferences-1.png',
    'https://example.com/preferences-2.png',
    'https://example.com/preferences-3.png',
  ],
  link: 'https://rashaungames.com/preferences',
};

describe('ProjectImages', () => {
  it('renders a horizontal carousel when a project has several screenshots', () => {
    render(<ProjectImages project={project} />);

    const carousel = screen.getByRole('region', {
      name: 'Preferences Game screenshots',
    });
    expect(carousel).toHaveAttribute('aria-roledescription', 'carousel');
    expect(carousel.className).toContain('snap-x');
    expect(carousel.className).toContain('md:overflow-visible');
    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(
      screen.getByRole('button', { name: 'Show screenshot 1 of 3' }),
    ).toHaveAttribute('aria-current', 'true');
    expect(
      screen.getByRole('button', { name: 'Show screenshot 2 of 3' }),
    ).toBeInTheDocument();
  });

  it('scrolls to the chosen screenshot from a dot button', async () => {
    const user = userEvent.setup();
    render(<ProjectImages project={project} />);

    await user.click(
      screen.getByRole('button', { name: 'Show screenshot 2 of 3' }),
    );

    expect(Element.prototype.scrollTo).toHaveBeenCalled();
  });

  it('keeps a single screenshot static', () => {
    render(
      <ProjectImages
        project={{ ...project, images: [project.images[0]] }}
      />,
    );

    expect(screen.getByRole('img', { name: /screenshot 1/ })).toBeInTheDocument();
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
