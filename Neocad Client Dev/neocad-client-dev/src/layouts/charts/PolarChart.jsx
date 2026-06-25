import React from "react";
import { Chart } from "react-chartjs-2";
import "chart.js/auto";

const PolarChart = ({ chartData, title }) => {
  return (
    <Chart
      type="polarArea"
      data={chartData}
      options={{
        plugins: {
          title: {
            display: !!title,
            text: `${title}`,
          },
          legend: {
            display: true,
            position: "bottom",
          },
        },
        responsive: true,
      }}
    />
  );
};
export default PolarChart;
