'use client';
import { Button } from './Button';

export function Pagination({
  page,
  total,
  pageSize,
  onPrev,
  onNext
}: {
  page: number;
  total: number;
  pageSize: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className='flex items-center justify-between p-3 border-t bg-gray-50'>
      <span className='text-xs text-gray-500'>Total: {total}</span>
      <div className='flex items-center gap-2'>
        <Button
          variant='secondary'
          size='sm'
          disabled={page <= 0}
          onClick={onPrev}
        >
          Previous
        </Button>
        <span className='text-sm'>
          {page + 1} / {totalPages}
        </span>
        <Button
          variant='secondary'
          size='sm'
          disabled={page + 1 >= totalPages}
          onClick={onNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
