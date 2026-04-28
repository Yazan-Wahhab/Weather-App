import type { ApexOptions } from "apexcharts";

export const baseOptions: ApexOptions = {
  chart: {
    type: "area",
    height: 300,
    toolbar: { show: false },
    background: "#13181e", // خلفية المخطط موحدة
  },
xaxis: {
  labels: {
    show: true,
    style: {
      colors: "#aaa",
      fontSize: "12px",
    },
  },
  axisBorder: { show: true, color: "#888" },
  axisTicks: { show: true, color: "#888" },
},
yaxis: {
  show: true,
  labels: {
    show: true,
    style: {
      colors: "#aaa",
      fontSize: "12px",
    },
  },
  axisBorder: { show: true, color: "#888" },
  axisTicks: { show: true, color: "#888" },
},
  grid: { show: false },
  stroke: { curve: "smooth", width: 3 },
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.5,
      gradientToColors: ["orange"],
      opacityFrom: 0.5,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
  colors: ["orange"],
  dataLabels: { enabled: false },
  legend: { show: false },
};
