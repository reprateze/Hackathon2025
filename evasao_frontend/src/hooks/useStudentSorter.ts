// src/utils/studentSorter.ts
export interface Student {
  id: string;
  name: string;
  course: string;
  accessFreq: string;
  activitiesDue: number;
  interaction: string;
  risk: string;
  lastLoginDaysAgo?: number | null;
}

export interface SortConfig {
  key: keyof Student;
  direction: 'asc' | 'desc';
}

export const getRiskOrder = (risk: string): number => {
  switch (risk.toLowerCase()) {
    case 'alto': return 1;
    case 'médio': return 2;
    case 'baixo': return 3;
    default: return 4;
  }
};

export const sortStudents = (students: Student[], sortConfig?: SortConfig): Student[] => {
  if (!sortConfig) return students;

  return [...students].sort((a, b) => {
    if (a[sortConfig.key] === null || a[sortConfig.key] === undefined) return 1;
    if (b[sortConfig.key] === null || b[sortConfig.key] === undefined) return -1;

    let valueA = a[sortConfig.key] as string | number;
    let valueB = b[sortConfig.key] as string | number;

    if (sortConfig.key === 'risk') {
      const riskOrderA = getRiskOrder(a.risk);
      const riskOrderB = getRiskOrder(b.risk);

      if (riskOrderA < riskOrderB) return sortConfig.direction === 'asc' ? 1 : -1;
      if (riskOrderA > riskOrderB) return sortConfig.direction === 'asc' ? -1 : 1;
      return 0;
    }

    if (sortConfig.key === 'lastLoginDaysAgo') {
      if (valueA < valueB) return sortConfig.direction === 'asc' ? 1 : -1;
      if (valueA > valueB) return sortConfig.direction === 'asc' ? -1 : 1;
      return 0;
    }

    if (typeof valueA === 'string') valueA = valueA.toLowerCase();
    if (typeof valueB === 'string') valueB = valueB.toLowerCase();

    if (valueA < valueB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valueA > valueB) return sortConfig.direction === 'asc' ? 1 : -1;

    return 0;
  });
};
