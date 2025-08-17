'use client';

import { HTMLAttributes } from 'react';
import clsx from 'clsx';

export function Table({
  className,
  ...rest
}: HTMLAttributes<HTMLTableElement>) {
  return (
    <table
      className={clsx('w-full border-collapse text-sm', className)}
      {...rest}
    />
  );
}
export function THead({
  className,
  ...rest
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={clsx('bg-gray-50 text-gray-700', className)}
      {...rest}
    />
  );
}
export function TBody({
  className,
  ...rest
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody
      className={clsx('bg-white', className)}
      {...rest}
    />
  );
}
export function TRow({
  className,
  ...rest
}: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={clsx('border-t', className)}
      {...rest}
    />
  );
}
export function TH({
  className,
  ...rest
}: HTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope='col'
      className={clsx('p-3 text-left font-medium', className)}
      {...rest}
    />
  );
}
export function TD({
  className,
  ...rest
}: HTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={clsx('p-3 align-top', className)}
      {...rest}
    />
  );
}
