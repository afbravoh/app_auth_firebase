'use client';

import { useEffect, useRef } from 'react';
import { useStatsStore } from '@/stores/useStatsStore';
import ChartCard from '@/ui/ChartCard';

import { Table, THead, TBody, TRow, TH, TD } from '@/ui/Table';
import { SortHeader } from '@/ui/SortHeader';
import { Pagination } from '@/ui/Pagination';
import { Select } from '@/ui/Select';
import { EmptyState } from '@/ui/EmptyState';
import { Spinner } from '@/ui/Spinner';

export default function DashboardPage() {
  const page = useStatsStore((s) => s.page);
  const pageSize = useStatsStore((s) => s.pageSize);
  const sortBy = useStatsStore((s) => s.sortBy);
  const sortOrder = useStatsStore((s) => s.sortOrder);
  const items = useStatsStore((s) => s.items);
  const total = useStatsStore((s) => s.total);
  const loading = useStatsStore((s) => s.loading);
  const error = useStatsStore((s) => s.error);
  const setPage = useStatsStore((s) => s.setPage);
  const setPageSize = useStatsStore((s) => s.setPageSize);
  const setSort = useStatsStore((s) => s.setSort);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    useStatsStore.getState().fetchPage(ac.signal);

    return () => ac.abort();
  }, [page, pageSize, sortBy, sortOrder]);

  const chartData = items.map((d) => ({
    fecha: new Date(d.fecha).toLocaleDateString(),
    valor: d.valor
  }));

  return (
    <main className='p-6 space-y-6'>
      <section className='rounded-2xl border bg-white shadow'>
        <div className='flex items-center justify-between p-3'>
          <h2 className='text-sm font-semibold'>Data</h2>
          <div className='flex items-center gap-2'>
            <Select
              aria-label='Rows per page'
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
            >
              {[5, 10, 20, 50].map((n) => (
                <option
                  key={n}
                  value={n}
                >
                  {n}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <Table>
          <THead>
            <TRow>
              <TH>
                <SortHeader
                  label='Name'
                  active={sortBy === 'nombreDato'}
                  order={sortOrder}
                  onClick={() => setSort('nombreDato')}
                />
              </TH>
              <TH>
                <SortHeader
                  label='Value'
                  active={sortBy === 'valor'}
                  order={sortOrder}
                  onClick={() => setSort('valor')}
                />
              </TH>
              <TH>
                <SortHeader
                  label='Date'
                  active={sortBy === 'fecha'}
                  order={sortOrder}
                  onClick={() => setSort('fecha')}
                />
              </TH>
            </TRow>
          </THead>
          <TBody>
            {loading && (
              <TRow>
                <TD>
                  <div className='flex items-center gap-2'>
                    <Spinner />
                    <span>Loading …</span>
                  </div>
                </TD>
              </TRow>
            )}
            {error && !loading && (
              <TRow>
                <TD className='text-red-600'>Error: {error}</TD>
              </TRow>
            )}
            {!loading && !error && items.length === 0 && (
              <TRow>
                <TD>
                  <EmptyState
                    title='No data'
                    message='Test with other params.'
                  />
                </TD>
              </TRow>
            )}
            {!loading &&
              !error &&
              items.map((r, i) => (
                <TRow key={`${r.nombreDato}-${i}`}>
                  <TD>{r.nombreDato}</TD>
                  <TD>{r.valor}</TD>
                  <TD>{new Date(r.fecha).toLocaleDateString()}</TD>
                </TRow>
              ))}
          </TBody>
        </Table>

        <Pagination
          page={page}
          total={total}
          pageSize={pageSize}
          onPrev={() => setPage(page - 1)}
          onNext={() => setPage(page + 1)}
        />
      </section>

      <div className='grid gap-6 md:grid-cols-2'>
        <>
          <ChartCard
            title='Trend of values.'
            data={chartData}
            xKey='fecha'
            yKey='valor'
            variant='line'
          />

          <ChartCard
            title='Distribution by data.'
            data={items}
            xKey='nombreDato'
            yKey='valor'
            variant='bar'
          />

          <ChartCard
            title='Trend of values (area).'
            data={chartData}
            xKey='fecha'
            yKey='valor'
            variant='area'
          />
        </>
      </div>
    </main>
  );
}
