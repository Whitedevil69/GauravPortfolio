import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { Home } from './Pages';

describe('Home page', () => {
  test('renders hero component', () => {
    render(<Home />);
    const heroElement = screen.getByText(/Gaurav Chakotiya/i);
    expect(heroElement).toBeInTheDocument();
  });

  test('renders two Spline components', () => {
    const { container } = render(<Home />);
    const splineElements = container.querySelectorAll('iframe[src*="spline.design"]');
    expect(splineElements.length).toBe(2);
  });
});
