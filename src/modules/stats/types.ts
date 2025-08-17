export type Stat = {
  nombreDato: string;
  valor: number;
  fecha: string;
};

export type SortBy = 'nombreDato' | 'valor' | 'fecha';
export type SortOrder = 'asc' | 'desc';

export type StatsData = {
  descripcion: string;
  datos: Stat[];
};
