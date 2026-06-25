import React from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import { Box } from "@mui/material";

const style = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "90%",
  width: "100%",
};

const CounterChart = ({ chartData, textCircle }) => {
  const plugins = [
    {
      beforeDraw: function (chart) {
        var width = chart.width,
          height = chart.height,
          ctx = chart.ctx;
        ctx.restore();
        var fontSize = (height / 160).toFixed(2);
        ctx.font = fontSize + "em sans-serif";
        ctx.textBaseline = "top";
        var text = `${textCircle}`,
          textX = Math.round((width - ctx.measureText(text).width) / 2),
          textY = height / 2;
        ctx.fillText(text, textX, textY);
        ctx.save();
      },
    },
  ];
  return (
    <Box component="div" sx={style}>
      <Doughnut type="doughnut" data={chartData} plugins={plugins} />
    </Box>
  );
};

export default CounterChart;
