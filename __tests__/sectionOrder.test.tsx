import React from 'react';
import { render, screen, within } from '@testing-library/react';
import Home from '../app/page';
import { sections } from '../app/lib/schema';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

describe('section order', () => {
  beforeAll(() => {
    window.scrollTo = jest.fn();
  });

  it('is About, Projects, Experience, Blogs, Skills', () => {
    expect(sections.map((section) => section.id)).toEqual([
      'about-me',
      'projects',
      'experience',
      'blogs',
      'skills',
    ]);
  });

  it('renders page sections in the same order as the nav links', () => {
    const { container } = render(<Home />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    const sectionTitles: string[] = sections.map((section) => section.title);
    // skip the brand link and external links: keep only section tabs
    const navIds = within(primaryNav)
      .getAllByRole('link')
      .filter((link) => sectionTitles.includes(link.textContent ?? ''))
      .map((link) => (link.getAttribute('href') ?? '').replace('#', ''));

    const pageIds = Array.from(
      container.querySelectorAll<HTMLElement>('main > .section[id]')
    ).map((element) => element.id);

    expect(pageIds).toEqual(sections.map((section) => section.id));
    expect(navIds).toEqual(pageIds);
  });
});
