'use client';
import { SelectHTMLAttributes, useId } from 'react';
import clsx from 'clsx';

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label?: string };

export function Select({ className, label, id, children, ...rest }: Props) {
  const uid = useId();
  const selectId = id ?? `sel-${uid}`;

  return (
    <div className={clsx('w-full', className)}>
      {label && (
        <label
          htmlFor={selectId}
          className='mb-1 block text-sm font-medium text-gray-700'
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={clsx(
          'w-full rounded-xl border border-gray-300 bg-white px-3 py-2 outline-none',
          'focus-visible:ring-2 focus-visible:ring-blue-600'
        )}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
}
