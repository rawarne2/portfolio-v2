import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NavBar from '../app/components/NavBar';
import { externalLinks, sections } from '../app/lib/schema';

describe('NavBar', () => {
  const handleHeaderClick = jest.fn();

  const renderNavBar = (activeSection: string | null = 'about-me') =>
    render(
      <NavBar
        handleHeaderClick={handleHeaderClick}
        activeSection={activeSection}
      />
    );

  it('renders every section link', () => {
    renderNavBar();
    for (const section of sections) {
      expect(
        screen.getAllByRole('link', { name: section.title }).length
      ).toBeGreaterThan(0);
    }
  });

  it('renders the external Games link safely targeting a new tab', () => {
    renderNavBar();
    const games = screen.getAllByRole('link', { name: /Games/ });
    expect(games.length).toBeGreaterThan(0);
    for (const link of games) {
      expect(link).toHaveAttribute('href', externalLinks[0].href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    }
  });

  it('calls handleHeaderClick with the section id when a link is clicked', async () => {
    const user = userEvent.setup();
    renderNavBar();
    const [projectsLink] = screen.getAllByRole('link', { name: 'Projects' });
    await user.click(projectsLink);
    expect(handleHeaderClick).toHaveBeenCalledWith('projects');
  });

  it('highlights the active section', () => {
    renderNavBar('experience');
    const [experienceLink] = screen.getAllByRole('link', {
      name: 'Experience',
    });
    expect(experienceLink.className).toContain('text-link');
    expect(experienceLink).toHaveAttribute('aria-current', 'true');
  });

  it('toggles the mobile menu', async () => {
    const user = userEvent.setup();
    renderNavBar();
    expect(
      screen.queryByRole('navigation', { name: 'Mobile' })
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(
      screen.getByRole('navigation', { name: 'Mobile' })
    ).toBeInTheDocument();
  });
});
