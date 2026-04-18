import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import type { HourlyWeather } from "./weatherChange";

interface WeatherChartProps {
    change?: HourlyWeather[];
}

const ChartWind: React.FC<WeatherChartProps> = ({ change }) => {
    const options: ApexOptions = {
        chart: {
            type: "area",
            height: 300,
            toolbar: { show: false },
            background: "transparent",
            foreColor: "#aaa",
        },

        xaxis: {
            categories:
                change
                    ?.filter((_, index) => index % 3 === 0)
                    .map((hour) => hour.time.split(" ")[1]) || [],

            labels: {
                show: true,
                style: {
                    colors: "#aaa",
                    fontSize: "12px",
                },
            },

            axisBorder: {
                show: true,
                color: "#555",
            },

            axisTicks: {
                show: true,
                color: "#555",
            },
        },

        yaxis: {
            labels: {
                show: true,
                style: {
                    colors: "#aaa",
                    fontSize: "12px",
                },
            },
        },

        grid: {
            show: false,
        },

        stroke: {
            curve: "smooth",
            width: 3,
        },

        fill: {
            type: "gradient",
            gradient: {
                type: "vertical",
                opacityFrom: 0.5,
                opacityTo: 0,
                stops: [0, 100],
            },
        },

        colors: ["orange"],
        dataLabels: { enabled: false },
        legend: { show: false },
    };

    const series = [
        {
            name: "Wind Speed (km/h)",
            data:
                change
                    ?.filter((_, index) => index % 3 === 0)
                    .map((hour) => hour.wind_kph) || [],
        },
    ];

    return (
        <div
            style={{
                background: "#14181e",
                padding: "12px",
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

export default ChartWind;
