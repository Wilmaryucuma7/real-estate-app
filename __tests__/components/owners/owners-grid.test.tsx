import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock OwnerCardList to simple component
jest.mock('@/components/owners/owner-card-list', () => ({
  __esModule: true,
  OwnerCardList: ({ owner }: any) => <div data-testid="owner-card">{owner.name}</div>,
}));

// Mock OwnerCardSkeleton
jest.mock('@/components/ui/skeletons', () => ({
  __esModule: true,
  OwnerCardSkeleton: () => <div data-testid="owner-skeleton" />,
}));

import { OwnersGrid } from '@/components/owners/owners-grid';

describe('OwnersGrid', () => {
  it('renders skeletons when loading', () => {
    render(<OwnersGrid owners={[]} isLoading={true} />);
    const skeletons = screen.getAllByTestId('owner-skeleton');
    expect(skeletons.length).toBe(6);
  });

  it('renders empty state when no owners', () => {
    render(<OwnersGrid owners={[]} isLoading={false} />);
    expect(screen.getByText('No owners found')).toBeInTheDocument();
  });

  it('renders owner cards when owners provided', () => {
    const owners = [
      { idOwner: '1', name: 'A', address: '', photo: null, birthday: null },
      { idOwner: '2', name: 'B', address: '', photo: null, birthday: null },
    ];

    render(<OwnersGrid owners={owners as any} isLoading={false} />);
    const cards = screen.getAllByTestId('owner-card');
    expect(cards.length).toBe(2);
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
  });
});
