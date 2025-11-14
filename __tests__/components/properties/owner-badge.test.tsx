import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock next/image
jest.mock('next/image', () => ({ __esModule: true, default: (props: any) => <img {...props} /> }));

// Mock OwnerBadgeLink to simply render children and expose href
jest.mock('@/components/properties/owner-badge-link', () => ({
  __esModule: true,
  OwnerBadgeLink: ({ href, children }: any) => <a href={href}>{children}</a>,
}));

// Mock getOwnerById API
const mockOwner = {
  idOwner: 'owner-1',
  name: 'Jane Doe',
  address: '456 Park Ave',
  photo: '/jane.jpg',
  birthday: '1980-01-01',
};

jest.mock('@/lib/api', () => ({
  getOwnerById: jest.fn(async () => mockOwner),
}));

import { OwnerBadge } from '@/components/properties/owner-badge';
import { ROUTES } from '@/lib/config/constants';

describe('OwnerBadge (server async component)', () => {
  it('renders owner information and link', async () => {
    const element = await OwnerBadge({ ownerId: 'owner-1' } as any);
    const { container } = render(element as any);

    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('View properties')).toBeInTheDocument();

    const anchor = container.querySelector('a');
    expect(anchor).toBeTruthy();
    expect(anchor).toHaveAttribute('href', ROUTES.OWNER_PROPERTIES(mockOwner.idOwner));
  });
});
