import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface AppointmentChartProps {
  data: {
    labels: string[];
    scheduled: number[];
    completed: number[];
    cancelled: number[];
  };
}

const AppointmentChart: React.FC<AppointmentChartProps> = ({ data }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Scheduled",
        data: data.scheduled,
        backgroundColor: "rgba(59, 130, 246, 0.7)",
      },
      {
        label: "Completed",
        data: data.completed,
        backgroundColor: "rgba(16, 185, 129, 0.7)",
      },
      {
        label: "Cancelled",
        data: data.cancelled,
        backgroundColor: "rgba(239, 68, 68, 0.7)",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Appointments Overview",
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div style={{ height: "300px" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default AppointmentChart;
