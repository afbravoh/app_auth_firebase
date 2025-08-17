'use client';

type Props = {
  label: string;
  active: boolean;
  order: 'asc' | 'desc';
  onClick: () => void;
};

export function SortHeader({ label, active, order, onClick }: Props) {
  const aria = active ? (order === 'asc' ? 'ascending' : 'descending') : 'none';
  return (
    <button
      className='inline-flex items-center gap-1 hover:underline'
      aria-sort={aria as any}
      onClick={onClick}
    >
      {label}
      <span aria-hidden='true'>
        {active ? (order === 'asc' ? '▲' : '▼') : '↕'}
      </span>
    </button>
  );
}
