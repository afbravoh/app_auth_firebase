import { NextResponse } from 'next/server';
import { querySchema } from '@/modules/stats/dto';
import { compare } from '@/modules/stats/sort';
import { Stat, StatsData } from '@/modules/stats/types';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs';

async function loadData(): Promise<StatsData> {
  const file = path.join(process.cwd(), 'public', 'stadisticData.json');
  const raw = await fs.readFile(file, 'utf-8');
  return JSON.parse(raw) as StatsData;
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid query', details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { page, pageSize, sortBy, sortOrder } = parsed.data;
    const data = await loadData();

    const sorted = data.datos.slice().sort((a: Stat, b: Stat) => {
      const av: number | string | Date =
        sortBy === 'fecha' ? new Date(a.fecha).getTime() : a[sortBy];
      const bv: number | string | Date =
        sortBy === 'fecha' ? new Date(b.fecha).getTime() : b[sortBy];
      return compare(av, bv, sortOrder);
    });

    const total = sorted.length;
    const start = page * pageSize;
    const items = sorted.slice(start, start + pageSize);

    return NextResponse.json({
      items,
      total,
      page,
      pageSize,
      sortBy,
      sortOrder
    });
  } catch (err: unknown) {
    console.log(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
