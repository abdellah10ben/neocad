import React from "react";
import { Chart } from "react-chartjs-2";
import "chart.js/auto";
import { Box } from "@mui/material";

const style = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "auto",
  width: "100%",
};

const PieChart = ({ chartData, title }) => {
  return (
    <Box sx={style}>
      <Chart
        type="pie"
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
        }}
      />
    </Box>
  );
};
export default PieChart;
