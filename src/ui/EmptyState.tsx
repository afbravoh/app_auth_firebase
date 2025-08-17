'use client';

export function EmptyState({
  title = 'Sin datos',
  message = 'No hay información para mostrar.'
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className='p-6 text-center text-gray-500'>
      <h4 className='font-medium'>{title}</h4>
      <p className='text-sm mt-1'>{message}</p>
    </div>
  );
}
