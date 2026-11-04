import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DeepDiveCard from '../app/components/DeepDiveCard';
import { DeepDiveType, ProjectType } from '../app/lib/schema';

const project: ProjectType & { deepDive: DeepDiveType } = {
  id: 6,
  title: 'Dynasty Football Dashboard',
  description: 'A full-stack analytics platform.',
  technologies: ['React', 'Python', 'PostgreSQL', 'Gemini AI'],
  github: ['https://github.com/rawarne2/sleeper-dashboard'],
  images: [],
  link: 'https://sleeper-dashboard-xi.vercel.app/',
  deepDive: {
    toggleLabel: 'View Architecture & Specs',
    metrics: [{ value: '230+', label: 'Automated tests' }],
    architecture: ['Multi-source ETL pipeline'],
    aiIntegration: 'Gemini generates trade suggestions.',
  },
};

describe('DeepDiveCard', () => {
  it('renders title, links, and tech pills', () => {
    render(<DeepDiveCard project={project} />);
    expect(screen.getByText('Dynasty Football Dashboard')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      project.github[0],
    );
    expect(screen.getByRole('link', { name: /Visit/ })).toHaveAttribute(
      'href',
      project.link,
    );
    expect(screen.getByText('Gemini AI')).toBeInTheDocument();
  });

  it('does not render the headline metric cards', () => {
    render(<DeepDiveCard project={project} />);
    expect(screen.queryByText('230+')).not.toBeInTheDocument();
  });

  it('uses the project linkLabel for the link button', () => {
    render(<DeepDiveCard project={{ ...project, linkLabel: 'View' }} />);
    expect(screen.getByRole('link', { name: /View/ })).toHaveAttribute(
      'href',
      project.link,
    );
    expect(
      screen.queryByRole('link', { name: /Visit/ }),
    ).not.toBeInTheDocument();
  });

  it('hides the deep-dive panel until toggled, then reveals specs', async () => {
    const user = userEvent.setup();
    render(<DeepDiveCard project={project} />);

    expect(
      screen.queryByText('Multi-source ETL pipeline'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Gemini generates trade suggestions.'),
    ).not.toBeInTheDocument();

    const toggle = screen.getByRole('button', {
      name: /View Architecture & Specs/,
    });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Multi-source ETL pipeline')).toBeInTheDocument();
    expect(
      screen.getByText('Gemini generates trade suggestions.'),
    ).toBeInTheDocument();
  });
});
