import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import type { HourlyWeather } from "./weatherChange"; // استورد النوع الصحيح

interface WeatherChartProps {
    change?: HourlyWeather[]; // هذا اسم الـ prop ونوعه
}
const WeatherChart: React.FC<WeatherChartProps> = ({ change }) => {
    const options: ApexOptions = {
        chart: {
            type: "area",
            height: 300,
            toolbar: { show: false },
                    background: "#13181e", // خلفية المخطط

        },

        xaxis: {
    categories: change?.filter((_, index) => index % 3 === 0).map(hour => hour.time.split(" ")[1]) || [],
    labels: {
        show: true,           // لازم يكون true
        style: {
            colors: "#aaa",   // لون النصوص
            fontSize: "12px",
        },
    },
    axisBorder: {
        show: true,           // يظهر الخط تحت المحور
        color: "#888",
    },
    axisTicks: {
        show: true,           // يظهر علامات صغيرة على المحور
        color: "#888",
    },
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
    axisBorder: {
        show: true,
        color: "#888",
    },
    axisTicks: {
        show: true,
        color: "#888",
    },
},

    grid: {
        show: false, // هذا بيشيل كل خطوط الشبكة
    },
        stroke: {
            curve: "smooth",
            width: 3,
        },

        fill: {
    type: "gradient",
    gradient: {
        shade: "light", // أو "dark" حسب الخلفية
        type: "vertical",
        shadeIntensity: 0.5,
        gradientToColors: ["orange"], // تحديد لون النهاية للتدرج
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 100],
    },
},
// حط colors: ["orange"] على السلسلة بدل هنا أو احذفه

        colors: ["orange"],

        dataLabels: { enabled: false },
        legend: { show: false },

        theme: {
            // mode: "dark",
        },
    };

    const series = [
        {
            name: "Temperature",
            data: change
                ?.filter((_, index) => index % 3 === 0)
                .map((hour) => hour.temp_c) || [],
        },
    ];

    return (
        <div
            style={{
                background: "#14181e",
                padding: "0px",
                borderRadius: "16px",
                marginTop:"20px",
            }}
        >
            <ReactApexChart
                options={options}
                series={series}
                type="area"
                height={300}
            />
        </div>
    );
};

export default WeatherChart;
