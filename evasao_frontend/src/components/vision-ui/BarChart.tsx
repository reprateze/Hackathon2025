import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface BarChartProps {
  barChartData: any[];
  barChartOptions: ApexOptions;
  height?: string;
}

const BarChart: React.FC<BarChartProps> = ({ barChartData, barChartOptions, height = "350px" }) => {
  const [chartData, setChartData] = useState<any[]>([]);
  const [chartOptions, setChartOptions] = useState<ApexOptions>({});

  useEffect(() => {
    setChartData(barChartData);
    setChartOptions(barChartOptions);
  }, [barChartData, barChartOptions]);

  return (
    <div style={{ height }}>
      <Chart
        options={chartOptions}
        series={chartData}
        type="bar"
        width="100%"
        height="100%"
      />
    </div>
  );
};

export default BarChart;
