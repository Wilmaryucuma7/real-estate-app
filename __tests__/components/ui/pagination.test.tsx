import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '@/components/ui/pagination';

describe('Pagination', () => {
  it('renders nothing when totalPages <= 1', () => {
    const onPageChange = jest.fn();
    const { container } = render(
      <Pagination
        currentPage={1}
        totalPages={1}
        onPageChange={onPageChange}
        hasNextPage={false}
        hasPreviousPage={false}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('calls onPageChange when clicking previous/next and page numbers', async () => {
    const onPageChange = jest.fn();
    const user = userEvent.setup();

    render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={onPageChange}
        hasNextPage={true}
        hasPreviousPage={true}
      />
    );

    // Prev button (choose the first match which corresponds to the mobile control)
    const prevButtons = screen.getAllByRole('button', { name: /Previous page/i });
    await user.click(prevButtons[0]);
    expect(onPageChange).toHaveBeenCalledWith(1);

    onPageChange.mockClear();

    // Click a page number (pick the first matching page button)
    const page3Buttons = screen.getAllByRole('button', { name: '3' });
    await user.click(page3Buttons[0]);
    expect(onPageChange).toHaveBeenCalledWith(3);

    onPageChange.mockClear();

    // Next button (first match)
    const nextButtons = screen.getAllByRole('button', { name: /Next page/i });
    await user.click(nextButtons[0]);
    expect(onPageChange).toHaveBeenCalledWith(3); // current 2 -> next should be 3
  });
});
