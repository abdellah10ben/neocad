import React from "react";
import { Chart } from "react-chartjs-2";
import "chart.js/auto";

const BarChart = ({ chartData, title }) => {
  return (
    <Chart
      type="bar"
      data={chartData}
      options={{
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 5,
            },
          },
        },
        plugins: {
          title: {
            display: !!title,
            text: `${title}`,
          },
          legend: {
            display: false,
          },
        },
      }}
    />
  );
};
export default BarChart;
