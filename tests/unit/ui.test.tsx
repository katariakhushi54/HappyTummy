import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Section } from '../../components/layout/section';
import { Container } from '../../components/layout/container';

describe('UI Primitives', () => {
  it('renders button with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('renders badge correctly', () => {
    render(<Badge>New Item</Badge>);
    expect(screen.getByText('New Item')).toBeInTheDocument();
  });

  it('renders section and container', () => {
    render(
      <Section data-testid="section">
        <Container data-testid="container">Content</Container>
      </Section>
    );
    expect(screen.getByTestId('section')).toBeInTheDocument();
    expect(screen.getByTestId('container')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
