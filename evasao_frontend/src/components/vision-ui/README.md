# Componentes Vision UI para o Sistema de Monitoramento de Evasão EAD

Este diretório contém componentes adaptados do Vision UI Dashboard para o sistema de monitoramento de evasão EAD da UNIFENAS.

## Componentes Disponíveis

### Gráficos
- **BarChart**: Gráfico de barras para visualização de dados categóricos
- **LineChart**: Gráfico de linha para visualização de tendências temporais
- **RiskDistributionChart**: Gráfico específico para distribuição de alunos por nível de risco
- **AccessTrendChart**: Gráfico específico para tendências de acesso ao longo do tempo

### Elementos de UI
- **StatCard**: Cards de estatísticas com ícones e indicadores coloridos
- **RiskTable**: Tabela aprimorada para exibição de alunos filtrados por nível de risco

## Uso

Os componentes foram projetados para trabalhar com os dados da API da UNIFENAS. Exemplos de uso:

```tsx
// Exemplo de uso do RiskDistributionChart
<RiskDistributionChart 
  highRiskCount={aiAnalysis?.highRiskCount || 0}
  mediumRiskCount={aiAnalysis?.mediumRiskCount || 0}
  lowRiskCount={aiAnalysis?.lowRiskCount || 0}
  height="300px"
/>

// Exemplo de uso do StatCard
<StatCard 
  title="Total de Alunos" 
  value={students.length}
  icon={<Users size={20} />}
  color="primary"
/>

// Exemplo de uso do RiskTable
<RiskTable 
  students={students}
  title="Alunos em Risco Alto"
  description="Alunos que requerem atenção imediata"
  filterRisk={["Alto"]}
  maxHeight="300px"
/>
```

## Dependências

Estes componentes dependem das seguintes bibliotecas:
- apexcharts
- react-apexcharts
- lucide-react (para ícones)

## Notas sobre Integração

Para integração completa com o backend, certifique-se de que:
1. O backend Flask esteja configurado com CORS para permitir requisições do domínio do frontend
2. O endpoint da API esteja corretamente configurado no App.tsx para alternar entre localhost e domínio público
