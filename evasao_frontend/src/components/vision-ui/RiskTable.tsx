import React, { useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Student {
  id: string;
  name: string;
  lastLoginDaysAgo?: number | null;
  risk: string;
}

interface RiskTableProps {
  students: Student[];
  title?: string;
  description?: string;
  maxHeight?: string;
  filterRisk?: string[];
}

const RiskTable: React.FC<RiskTableProps> = ({
  students,
  title = "Alunos em Risco",
  description = "Lista de alunos filtrados por nível de risco",
  maxHeight = "400px",
  filterRisk = ["Alto", "Médio"]
}) => {

  const [sortConfig, setSortConfig] = useState<{ key: keyof Student; direction: 'asc' | 'desc' }>({ key: 'name', direction: 'asc' });
  const [isSorting, setIsSorting] = useState(false);

  // Filtrar os alunos pelo risco
  const filteredStudents = useMemo(() => {
    return filterRisk.length > 0
      ? students.filter(student => filterRisk.includes(student.risk))
      : students;
  }, [students, filterRisk]);

  // Calcular a média dos dias desde o último login
  const calculateAverageLastAccess = (): string => {
    if (filteredStudents.length === 0) return "0";

    const validDays = filteredStudents
      .filter(s => s.lastLoginDaysAgo !== null && s.lastLoginDaysAgo !== undefined)
      .map(s => s.lastLoginDaysAgo as number);

    if (validDays.length === 0) return "0";

    const average = validDays.reduce((sum, days) => sum + days, 0) / validDays.length;

    return average.toFixed(1);
  };

  // Ordenar os alunos
  const sortedStudents = useMemo(() => {
    if (!isSorting) return filteredStudents;

    return [...filteredStudents].sort((a, b) => {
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
  }, [filteredStudents, isSorting, sortConfig]);

  // Definir a ordem de risco
  const getRiskOrder = (risk: string): number => {
    switch (risk.toLowerCase()) {
      case 'alto': return 1;
      case 'médio': return 2;
      case 'baixo': return 3;
      default: return 4;
    }
  };

  // Função de ordenação ao clicar no cabeçalho
  const handleSort = (key: keyof Student) => {
    let direction: 'asc' | 'desc' = 'asc';

    if (isSorting && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    setSortConfig({ key, direction });
    setIsSorting(true);
  };

  // Ícone de ordenação
  const renderSortArrow = (columnKey: keyof Student) => {
    if (!isSorting || sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? '▲' : '▼';
  };

  // Badge de risco
  const getRiskBadgeVariant = (risk: string): 'destructive' | 'secondary' | 'outline' | 'default' => {
    switch (risk.toLowerCase()) {
      case 'alto': return 'destructive';
      case 'médio': return 'secondary';
      case 'baixo': return 'outline';
      default: return 'default';
    }
  };

  return (
    <Card className="overflow-hidden border-0 shadow-md bg-black/20 backdrop-blur-sm text-white">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
        <p className="text-sm mt-2">
          Média de dias desde o último login: <strong>{calculateAverageLastAccess()} dias</strong>
        </p>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]" style={{ maxHeight }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead onClick={() => handleSort('name')} className="cursor-pointer">
                  Nome {renderSortArrow('name')}
                </TableHead>
                <TableHead onClick={() => handleSort('lastLoginDaysAgo')} className="text-center cursor-pointer">
                  Últ. Login (dias) {renderSortArrow('lastLoginDaysAgo')}
                </TableHead>
                <TableHead className="cursor-pointer">
                  Risco {renderSortArrow('risk')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedStudents.length > 0 ? (
                sortedStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>{student.name}</TableCell>
                    <TableCell className="text-center">{student.lastLoginDaysAgo ?? '-'}</TableCell>
                    <TableCell>
                      <Badge variant={getRiskBadgeVariant(student.risk)}>{student.risk}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center">Nenhum aluno encontrado</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default RiskTable;
