import { useState, useEffect } from 'react';
import './App.css';
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent,
} from '@/components/ui/card';
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import ChatToggle from '../src/components/ChatToggle/ChatToggle';

import StatCard from '@/components/vision-ui/StatCard';
import RiskDistributionChart from '@/components/vision-ui/RiskDistributionChart';
import AccessTrendChart from '@/components/vision-ui/AccessTrendChart';
import RiskTable from '@/components/vision-ui/RiskTable';
import GlobeWithContinents from '../src/components/globe/GlobeWithContinents';
import Header from '../src/components/Header/Header';

import MenuLateral from '../src/components/Menu/Menu';

import { AlertTriangle, Clock, Users, Activity } from 'lucide-react';

// Interfaces
interface Student {
  id: string;
  name: string;
  course: string;
  accessFreq: string;
  activitiesDue: number;
  interaction: string;
  risk: string;
  lastLoginDaysAgo?: number | null;
}

interface AiAnalysis {
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  summary: string;
}

function App() {
  // Estados
  const [students, setStudents] = useState<Student[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysis | null>(null);
  const [isLoadingStudents, setIsLoadingStudents] = useState(true);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSorting, setIsSorting] = useState(false);

  const [isCollapsed, setIsCollapsed] = useState(false); // Estado do Menu Lateral

  const [sortConfig, setSortConfig] = useState<{ key: keyof Student; direction: 'asc' | 'desc' }>(
    { key: 'name', direction: 'asc' }
  );


  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const API_BASE_URL = isLocalhost
    ? 'http://localhost:5001/api'
    : 'https://5001-i5dltid447ix89u99hvtj-cb667664.manus.computer/api';

  useEffect(() => {
    const fetchData = async () => {
      setIsLoadingStudents(true);
      setIsLoadingAnalysis(true);
      setError(null);
      try {
        const [studentsResponse, analysisResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/alunos`),
          fetch(`${API_BASE_URL}/analise-ia`),
        ]);

        if (!studentsResponse.ok) {
          const errData = await studentsResponse.json().catch(() => ({}));
          throw new Error(`Erro ao buscar alunos: ${studentsResponse.status} ${studentsResponse.statusText} ${errData.error || ''}`);
        }
        if (!analysisResponse.ok) {
          const errData = await analysisResponse.json().catch(() => ({}));
          throw new Error(`Erro ao buscar análise IA: ${analysisResponse.status} ${analysisResponse.statusText} ${errData.error || ''}`);
        }

        const studentsData = await studentsResponse.json();
        const analysisData = await analysisResponse.json();

        if (!Array.isArray(studentsData)) {
          throw new Error("Formato inesperado recebido para lista de alunos.");
        }
        if (typeof analysisData !== 'object' || analysisData === null || typeof analysisData.summary !== 'string') {
          throw new Error("Formato inesperado recebido para análise IA.");
        }

        setStudents(studentsData);
        setAiAnalysis(analysisData);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido ao carregar dados iniciais.');
      } finally {
        setIsLoadingStudents(false);
        setIsLoadingAnalysis(false);
      }
    };
    fetchData();
  }, [API_BASE_URL]);

  const getRiskBadgeVariant = (risk: string): 'destructive' | 'secondary' | 'outline' | 'default' => {
    switch (risk?.toLowerCase()) {
      case 'alto': return 'destructive';
      case 'médio': return 'secondary';
      case 'baixo': return 'default';
      default: return 'default';
    }
  };

  const calculateHighRiskPercentage = (): string => {
    if (!aiAnalysis || students.length === 0) return "0%";
    return `${Math.round((aiAnalysis.highRiskCount / students.length) * 100)}%`;
  };

  const calculateAverageLastAccess = (): string => {
    if (students.length === 0) return "0";
    const validDays = students
      .filter(s => s.lastLoginDaysAgo !== null && s.lastLoginDaysAgo !== undefined)
      .map(s => s.lastLoginDaysAgo as number);

    if (validDays.length === 0) return "0";
    const average = validDays.reduce((sum, days) => sum + days, 0) / validDays.length;
    return average.toFixed(1);
  };

  const handleSort = (key: keyof Student) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (isSorting && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setIsSorting(true);
  };

  const renderSortArrow = (columnKey: keyof Student) => {
    if (!isSorting || sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? '▲' : '▼';
  };

  const sortedStudents = isSorting
    ? [...students].sort((a, b) => {
      if (a[sortConfig.key] === null || a[sortConfig.key] === undefined) return 1;
      if (b[sortConfig.key] === null || b[sortConfig.key] === undefined) return -1;

      let valueA = a[sortConfig.key] as string | number;
      let valueB = b[sortConfig.key] as string | number;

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
    })
    : students;

  return (
    <div className="flex min-h-screen">
      <MenuLateral
        onLogout={() => console.log('Logout realizado')}
        isCollapsed={isCollapsed}
        toggleCollapse={() => setIsCollapsed(prev => !prev)}
      />

      <div className="flex-1 overflow-auto relative bg-gradient-to-br from-[#1b1e35] via-[#1f1f46] to-[#16192a] text-white px-4 md:px-6 py-6 pt-28">
        <Header isCollapsed={isCollapsed} />

        <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_30%_70%,rgba(101,115,255,0.6)_0%,transparent_70%)] blur-[200px]" />

        {error && (
          <Card className="mb-6 bg-destructive/10 border border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Erro ao Carregar Dados</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{error}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Verifique se o backend está rodando e acessível em {API_BASE_URL}.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Conteúdo Principal */}

        <h2 className="text-4xl font-extrabold mb-4 px-80">
          General Statistics
        </h2>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 max-w-[1400px] mx-auto">
          <div className="xl:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <StatCard
                title="Total de Alunos"
                value={isLoadingStudents ? "..." : students.length}
                icon={<Users size={32} />}
                color="primary"
              />

              <StatCard
                title="Alunos em Risco Alto"
                value={isLoadingAnalysis ? "..." : aiAnalysis?.highRiskCount || 0}
                icon={<AlertTriangle size={32} />}
                color="danger"
                description={`${calculateHighRiskPercentage()} do total`}
              />

              <StatCard
                title="Tempo Médio Desde Último Acesso"
                value={isLoadingStudents ? "..." : `${calculateAverageLastAccess()} dias`}
                icon={<Clock size={32} />}
                color="warning"
              />

              <StatCard
                title="Alunos Ativos (Últ. acesso < 7d)"
                value={isLoadingStudents ? "..." : students.filter(s => (s.lastLoginDaysAgo || 0) < 7).length}
                icon={<Activity size={32} />}
                color="success"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RiskDistributionChart
                highRiskCount={aiAnalysis?.highRiskCount || 0}
                mediumRiskCount={aiAnalysis?.mediumRiskCount || 0}
                lowRiskCount={aiAnalysis?.lowRiskCount || 0}
                highRiskStudents={students.filter(student => student.risk === 'Alto')}
                mediumRiskStudents={students.filter(student => student.risk === 'Médio')}
                lowRiskStudents={students.filter(student => student.risk === 'Baixo')}
                height="300px"
              />
              <AccessTrendChart height="300px" students={students} />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Lista de Alunos</CardTitle>
                <CardDescription>Visão geral dos alunos e seus indicadores de risco.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingStudents ? (
                  <p>Carregando alunos...</p>
                ) : students.length > 0 ? (
                  <ScrollArea className="h-[700px]">
                    <Table className='h-[700px]'>
                      <TableHeader>
                        <TableRow>
                          <TableHead onClick={() => handleSort('name')} className="cursor-pointer select-none">
                            <div className="flex items-center">
                              Nome
                              <span className="ml-1">{renderSortArrow('name')}</span>
                            </div>
                          </TableHead>
                          <TableHead onClick={() => handleSort('lastLoginDaysAgo')} className="text-center cursor-pointer select-none">
                            <div className="flex justify-between items-center">
                              Últ. Login (dias)
                              <span className="ml-2">{renderSortArrow('lastLoginDaysAgo')}</span>
                            </div>
                          </TableHead>
                          <TableHead onClick={() => handleSort('risk')} className="cursor-pointer select-none">
                            <div className="flex justify-between items-center">
                              Risco (IA)
                              <span className="ml-2">{renderSortArrow('risk')}</span>
                            </div>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sortedStudents.map(student => (
                          <TableRow key={student.id}>
                            <TableCell>{student.name}</TableCell>
                            <TableCell className="text-center">{student.lastLoginDaysAgo ?? '-'}</TableCell>
                            <TableCell>
                              <Badge variant={getRiskBadgeVariant(student.risk)}>{student.risk}</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                ) : (
                  <p>Nenhum aluno encontrado.</p>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="xl:col-span-2 flex flex-col gap-6">
            <div className="w-full h-[320px] md:h-[400px] xl:h-[650px] flex items-center justify-center">
              <GlobeWithContinents />
            </div>

            <RiskTable
              students={students}
              title="Alunos em Risco Alto"
              description="Alunos que requerem atenção imediata"
              filterRisk={["Alto"]}
              maxHeight="300px"
            />

            <Card className="overflow-hidden border-0 shadow-md bg-black/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Análise Geral IA</CardTitle>
                <CardDescription>Resumo do risco de evasão baseado no último acesso.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingAnalysis ? (
                  <p>Carregando análise...</p>
                ) : aiAnalysis ? (
                  <>
                    <p><strong>Risco Alto:</strong> {aiAnalysis.highRiskCount}</p>
                    <p><strong>Risco Médio:</strong> {aiAnalysis.mediumRiskCount}</p>
                    <p><strong>Risco Baixo:</strong> {aiAnalysis.lowRiskCount}</p>
                    <hr className="my-3" />
                    <p className="text-sm text-muted-foreground">{aiAnalysis.summary}</p>
                  </>
                ) : (
                  <p>Não foi possível carregar a análise.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="mt-10 text-center text-xs text-muted-foreground">
          Desenvolvido para o VII Hackathon UNIFENAS — 2025
        </footer>

        <ChatToggle />
      </div>
    </div>
  );
}

export default App;
