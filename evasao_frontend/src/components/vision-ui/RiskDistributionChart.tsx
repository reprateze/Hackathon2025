import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import BarChart from "@/components/vision-ui/BarChart";
import RiskModal from "@/components/Modal/ModalRisk/RiskModal"; // Ajuste o path conforme seu projeto
import { ApexOptions } from "apexcharts";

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

interface RiskDistributionChartProps {
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  highRiskStudents: Student[];
  mediumRiskStudents: Student[];
  lowRiskStudents: Student[];
  height?: string;
}

const RiskDistributionChart: React.FC<RiskDistributionChartProps> = ({
  highRiskCount,
  mediumRiskCount,
  lowRiskCount,
  highRiskStudents,
  mediumRiskStudents,
  lowRiskStudents,
  height = "350px"
}) => {
  const [selectedRisk, setSelectedRisk] = React.useState<string | null>(null);
  const [selectedStudents, setSelectedStudents] = React.useState<Student[]>([]); // ✅ Correção: array de Student
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleBarClick = (risk: string) => {
    setSelectedRisk(risk);

    switch (risk) {
      case 'Alto':
        setSelectedStudents(highRiskStudents);
        break;
      case 'Médio':
        setSelectedStudents(mediumRiskStudents);
        break;
      case 'Baixo':
        setSelectedStudents(lowRiskStudents);
        break;
      default:
        setSelectedStudents([]);
    }

    setIsModalOpen(true);
  };

  const barChartData = [
    {
      name: "Alunos",
      data: [highRiskCount, mediumRiskCount, lowRiskCount]
    }
  ];

  const barChartOptions: ApexOptions = {
    chart: {
      toolbar: { show: false },
      background: 'transparent',
      events: {
        dataPointSelection: (event, chartContext, config) => {
          const clickedRisk = config.w.config.xaxis.categories[config.dataPointIndex];
          handleBarClick(clickedRisk);
        },
      },
    },
    tooltip: { theme: "dark" },
    xaxis: {
      categories: ['Alto', 'Médio', 'Baixo'],
      labels: {
        style: {
          colors: ['#ef4444', '#d67600', '#22c55e'],
          fontSize: '14px',
          fontWeight: 600,
        },
      },
      axisBorder: { color: '#334155' },
      axisTicks: { color: '#334155' },
    },
    yaxis: {
      labels: {
        style: { colors: "#c8cfca", fontSize: "12px" },
      },
    },
    grid: {
      borderColor: "#56577A",
      strokeDashArray: 5,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    fill: {
      opacity: 0.8,
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        gradientToColors: ["#ba0000", "#d67600", "#00cd4b"],
        stops: [0, 100],
      },
    },
    colors: ["#ff0000", "#FF8C00", "#4ADE80"],
    dataLabels: { enabled: false },
    plotOptions: {
      bar: { borderRadius: 6, columnWidth: "40%", distributed: true },
    },
    legend: { show: false }
  };

  return (
    <>
      <Card className="overflow-hidden border-0 shadow-md bg-black/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Distribuição de Risco</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChart
            barChartData={barChartData}
            barChartOptions={barChartOptions}
            height={height}
          />
        </CardContent>
      </Card>

      <RiskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        riskLevel={selectedRisk}
        students={selectedStudents}
      />
    </>
  );
};

export default RiskDistributionChart;
