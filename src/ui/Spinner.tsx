'use client';

export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <span
      className='inline-block animate-spin rounded-full border-2 border-gray-400 border-t-transparent'
      style={{ width: size, height: size }}
      aria-label='Loading'
    />
  );
}
