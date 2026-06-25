import { Chart } from "react-chartjs-2";
import "chartjs-adapter-moment";


const GanttChart = ({ chartData }) => {
  const config = {
    type: "bar",
    data: chartData,
    options: {
      indexAxis: "y",
      scales: {
        x: {
          min: "2022-02-13",
          type: "time",
          time: {
            unit: "day",
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  };
  return <Chart {...config} />;
};

export default GanttChart;
