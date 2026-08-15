import React from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

interface LineChartProps {
  lineChartData: ApexAxisChartSeries;
  lineChartOptions: ApexOptions;
  height?: string;
}

const LineChart: React.FC<LineChartProps> = ({ lineChartData, lineChartOptions, height = "350px" }) => {
  return (
    <div style={{ height }}>
      <Chart
        options={lineChartOptions}
        series={lineChartData}
        type="area"
        width="100%"
        height="100%"
      />
    </div>
  );
};

export default LineChart;
