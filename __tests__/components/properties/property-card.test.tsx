import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock next/link to render a simple anchor
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children }: any) => <a href={href}>{children}</a>,
}));

// Mock next/image to a simple img
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img src={props.src} alt={props.alt} />,
}));

// Mock OwnerBadge to a simple component
jest.mock('@/components/properties/owner-badge', () => ({
  __esModule: true,
  OwnerBadge: ({ ownerId }: any) => <div data-testid="owner-badge">owner:{ownerId}</div>,
}));

import { PropertyCard } from '@/components/properties/property-card';
import { ROUTES } from '@/lib/config/constants';

const mockProperty = {
  slug: 'test-property',
  idOwner: 'owner-1',
  name: 'Test Property',
  address: '123 Main St',
  price: 1000,
  image: '/test.jpg',
} as const;

describe('PropertyCard', () => {
  it('renders property details and link', () => {
    render(<PropertyCard property={mockProperty as any} />);

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('123 Main St')).toBeInTheDocument();
    expect(screen.getByText('$1,000')).toBeInTheDocument();

    const anchor = screen.getByRole('link');
    expect(anchor).toHaveAttribute('href', expect.stringContaining(ROUTES.PROPERTY_DETAIL(mockProperty.slug)));

    expect(screen.getByTestId('owner-badge')).toHaveTextContent('owner:owner-1');
  });
});
