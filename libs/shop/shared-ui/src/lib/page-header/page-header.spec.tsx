import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PageHeader } from './page-header';

describe('PageHeader', () => {
  it('should render title', () => {
    render(<PageHeader title="Shop Demo" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Shop Demo');
  });

  it('should render subtitle when provided', () => {
    render(<PageHeader title="Shop" subtitle="Welcome to our store" />);
    expect(screen.getByText('Welcome to our store')).toBeInTheDocument();
  });

  it('should not render subtitle when not provided', () => {
    render(<PageHeader title="Shop" />);
    expect(screen.queryByRole('paragraph')).not.toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(<PageHeader title="Shop" className="custom-header" />);
    const header = container.querySelector('header');
    expect(header?.className).toContain('custom-header');
  });
});
