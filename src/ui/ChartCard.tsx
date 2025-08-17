'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useMemo } from 'react';

type Variant = 'line' | 'bar' | 'area';

type ChartCardProps<
  T extends Record<string, unknown> = Record<string, unknown>
> = {
  title: string;
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
  variant?: Variant;
  height?: number;
  grid?: boolean;
};

export default function ChartCard<T extends Record<string, unknown>>({
  title,
  data,
  xKey,
  yKey,
  variant = 'line',
  height = 256,
  grid = true
}: ChartCardProps<T>) {
  const chart = useMemo(() => {
    const xKeyStr = String(xKey);
    const yKeyStr = String(yKey);

    switch (variant) {
      case 'bar':
        return (
          <BarChart data={data}>
            {grid && <CartesianGrid strokeDasharray='3 3' />}
            <XAxis dataKey={xKeyStr} />
            <YAxis />
            <Tooltip />
            <Bar dataKey={yKeyStr} />
          </BarChart>
        );

      case 'area':
        return (
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id='chart-fill'
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >
                <stop
                  offset='5%'
                  stopColor='currentColor'
                  stopOpacity={0.25}
                />
                <stop
                  offset='95%'
                  stopColor='currentColor'
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            {grid && <CartesianGrid strokeDasharray='3 3' />}
            <XAxis dataKey={xKeyStr} />
            <YAxis />
            <Tooltip />
            <Area
              type='monotone'
              dataKey={yKeyStr}
              stroke='currentColor'
              fill='url(#chart-fill)'
            />
          </AreaChart>
        );

      case 'line':
      default:
        return (
          <LineChart data={data}>
            {grid && <CartesianGrid strokeDasharray='3 3' />}
            <XAxis dataKey={xKeyStr} />
            <YAxis />
            <Tooltip />
            <Line
              type='monotone'
              dataKey={yKeyStr}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        );
    }
  }, [data, xKey, yKey, variant, grid]);

  return (
    <div className='rounded-2xl border shadow p-4 bg-white'>
      <h3 className='text-base font-semibold mb-3'>{title}</h3>
      <div style={{ height }}>
        <ResponsiveContainer
          width='100%'
          height='100%'
        >
          {chart}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
