import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface TestStatusChartProps {
  data: {
    pending: number;
    completed: number;
    reviewed: number;
  };
}

const TestStatusChart: React.FC<TestStatusChartProps> = ({ data }) => {
  const chartData = {
    labels: ["Pending", "Completed", "Reviewed"],
    datasets: [
      {
        data: [data.pending, data.completed, data.reviewed],
        backgroundColor: [
          "rgba(251, 191, 36, 0.7)",
          "rgba(59, 130, 246, 0.7)",
          "rgba(16, 185, 129, 0.7)",
        ],
        borderColor: [
          "rgba(251, 191, 36, 1)",
          "rgba(59, 130, 246, 1)",
          "rgba(16, 185, 129, 1)",
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      title: {
        display: true,
        text: "Test Results Status",
        font: {
          size: 16,
        },
      },
    },
  };

  return (
    <div style={{ height: "300px" }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
};

export default TestStatusChart;
