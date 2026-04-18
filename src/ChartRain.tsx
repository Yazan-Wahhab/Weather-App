import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import type { HourlyWeather } from "./weatherChange"; // استورد النوع الصحيح

interface WeatherChartProps {
    change?: HourlyWeather[]; // هذا اسم الـ prop ونوعه
}
const ChartRain: React.FC<WeatherChartProps> = ({ change }) => {
    const options: ApexOptions = {
        chart: {
            type: "area",
            height: 300,
            toolbar: { show: false },
        },
        tooltip: {
            y: {
                formatter: (value: number) => `${value}%`,
                title: {
                    formatter: () => "Rain Chance",
                },
            },
        },
        xaxis: {
            categories:
                change
                    ?.filter((_, index) => index % 3 === 0)
                    .map((hour) => {
                        const timeParts = hour.time.split(" ")[1]; // "03:00"
                        return timeParts; // أو parseInt(timeParts.split(":")[0], 10) للرقم فقط
                    }) || [],

            labels: {
                style: {
                    colors: "#aaa",
                },
            },
            axisBorder: { show: false }, // border المحور
            axisTicks: { show: false },
        },
        yaxis: {
    min: 0,
    max: 100,
    labels: {
        formatter: (val) => `${val}%`,
        style: {
            colors: "#aaa",
        },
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
                opacityFrom: 0.5,
                opacityTo: 0.05,
            },
        },

        colors: ["orange"],

        dataLabels: { enabled: false },
        legend: { show: false },

        theme: {
            mode: "dark",
        },
    };

    const series = [
        {
            name: "Rain Chance",
            data:
                change
                    ?.filter((_, index) => index % 3 === 0)
                    .map((hour) => hour.chance_of_rain) || [],
        },
    ];

    return (
        <div
            style={{
                background: "#14181e",
                padding: "20px",
                borderRadius: "16px",
                marginTop: "40px",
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

export default ChartRain;