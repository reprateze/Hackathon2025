import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import LineChart from "@/components/vision-ui/LineChart";
import { ApexOptions } from "apexcharts";
import { format, subDays } from "date-fns";
import AccessModal from "../Modal/ModalAcess/AcessModal"; // importar o modal

interface DataPointSelectionOptions {
  dataPointIndex: number;
  seriesIndex: number;
  selectedDataPoints: number[][];
}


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

interface AccessTrendChartProps {
  students: Student[];
  height?: string;
}

const AccessTrendChart: React.FC<AccessTrendChartProps> = ({
  students,
  height = "350px"
}) => {

  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const last7Days = Array.from({ length: 7 }).map((_, index) => {
    const date = subDays(new Date(), 6 - index);
    return format(date, "dd/MM");
  });

  const loginCountsPerDay = last7Days.map(date => {
    const currentDate = new Date();

    const count = students.filter(student => {
      if (student.lastLoginDaysAgo === null || student.lastLoginDaysAgo === undefined) {
        return false;
      }

      const loginDate = subDays(currentDate, student.lastLoginDaysAgo);
      return format(loginDate, "dd/MM") === date;
    }).length;

    return { date, count };
  });

  const studentsOnSelectedDate = students.filter(student => {
    if (student.lastLoginDaysAgo === null || student.lastLoginDaysAgo === undefined) return false;

    const loginDate = format(subDays(new Date(), student.lastLoginDaysAgo), "dd/MM");
    return loginDate === selectedDate;
  });

  const handleChartClick = (
    event: PointerEvent,
    chartContext: unknown,
    options: DataPointSelectionOptions
  ) => {
    if (options.dataPointIndex === -1) return; // Segurança caso clique fora

    const clickedDate = loginCountsPerDay[options.dataPointIndex].date;
    setSelectedDate(clickedDate);
    setIsModalOpen(true);
  };

  const lineChartOptions: ApexOptions = {
    chart: {
      toolbar: { show: false },
      background: 'transparent',
      events: {
        dataPointSelection: handleChartClick
      }
    },
    markers: { size: 6 },
    tooltip: { theme: "dark", intersect: true, shared: false },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    xaxis: {
      categories: loginCountsPerDay.map(item => item.date),
      labels: { style: { colors: "#c8cfca", fontSize: "12px" } },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      labels: { style: { colors: "#c8cfca", fontSize: "12px" } }
    },
    legend: { show: false },
    grid: {
      borderColor: "#56577A",
      strokeDashArray: 5,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } }
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        shadeIntensity: 0.5,
        gradientToColors: ["#0075FF", "#2CD9FF"],
        inverseColors: true,
        opacityFrom: 0.8,
        opacityTo: 0.5,
        stops: [0, 100]
      }
    },
    colors: ["#0075FF"]
  };

  const lineChartData = [
    {
      name: "Acessos",
      data: loginCountsPerDay.map(item => item.count)
    }
  ];

  return (
    <>
      <Card className="overflow-hidden border-0 shadow-md bg-black/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Tendência de Acesso (Últimos 7 dias)</CardTitle>
        </CardHeader>
        <CardContent>
          <LineChart
            lineChartData={lineChartData}
            lineChartOptions={lineChartOptions}
            height={height}
          />
        </CardContent>
      </Card>

      <AccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        date={selectedDate}
        students={studentsOnSelectedDate}
      />
    </>
  );
};

export default AccessTrendChart;
