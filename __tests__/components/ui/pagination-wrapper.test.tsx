import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => new URLSearchParams('q=test'),
}));

import { PaginationWrapper } from '@/components/ui/pagination-wrapper';

describe('PaginationWrapper', () => {
  beforeEach(() => mockPush.mockClear());

  it('calls router.push with updated page param', async () => {
    const user = userEvent.setup();

    render(
      <PaginationWrapper
        currentPage={1}
        totalPages={3}
        hasNextPage={true}
        hasPreviousPage={false}
        basePath="/owners"
      />
    );

    // Click page 2 (multiple page buttons may exist; choose first '2')
    const pageButtons = screen.getAllByRole('button', { name: '2' });
    await user.click(pageButtons[0]);

    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining('page=2'), { scroll: false });
  });
});
