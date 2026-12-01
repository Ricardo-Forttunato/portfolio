import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { projects } from '../../data/projects';
import Portfolio from './Portfolio';

describe('Portfolio projects', () => {
  it('renders every project regardless of order', () => {
    render(<Portfolio />);

    const projectTitles = screen.getAllByRole('heading', { level: 3 }).map((element) => element.textContent);
    const expectedTitles = projects.map((project) => project.title.pt);

    expect(projectTitles).toHaveLength(expectedTitles.length);
    expect(projectTitles).toEqual(expect.arrayContaining(expectedTitles));
  });
});
