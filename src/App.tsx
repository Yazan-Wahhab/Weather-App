import { useEffect, useState } from "react";
import styles from "./App.module.css";
import { WeatherDataFetch } from "./class";
import { WeatherSunriseFetch } from "./sunrise";
import { WeatherDataChangeFetch } from "./weatherChange";
import { MdVisibility } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { WiBarometer } from "react-icons/wi";
import { WiSunrise, WiSunset } from "react-icons/wi";
import { WeatherDataChangeFetchSeven } from "./Seven";
import "leaflet/dist/leaflet.css";

import {
    WiDaySunny,
    WiCloud,
    // WiRain,
    // WiRaindrop,
    WiShowers,
    // WiSprinkle,
    // WiWindy,
    WiStrongWind,
    WiThermometer,
} from "react-icons/wi";
import WeatherChart from "./WeatherChart";
import ChartRain from "./ChartRain";
import ChartWind from "./ChartWind";
import CitySearch from "./CitySearch";
import MapPicker from "./MapPicker";
function App() {
    const [showMap, setShowMap] = useState(false);
    // const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(
    //     null,
    // );
    const fetchWeatherByCoords = async (lat: number, lon: number) => {
        const query = `${lat},${lon}`;

        const w = new WeatherDataFetch(key, query);
        await w.fetchWeather();
        setWeather(w);

        const s = new WeatherSunriseFetch(key, query);
        await s.fetchSunrise();
        setSunrise(s);

        const c = new WeatherDataChangeFetch(key, query);
        await c.fetchChangeWeather();
        setChange(c);

        const seven = new WeatherDataChangeFetchSeven(key, query);
        await seven.fetchChangeWeather();
        setsevenChange(seven);
        setSelectedCity(w["cityName"] || city);
    };

    const handleLocationSelect = (lat: number, lon: number) => {
        // setCoords({ lat, lon });
        setShowMap(false);

        // لما يختار المستخدم الموقع، نعمل fetch للطقس بالإحداثيات
        fetchWeatherByCoords(lat, lon);
    };

    // const ref = useRef();
    const [city, setCity] = useState("Aleppo");
    const [selectedCity, setSelectedCity] = useState<string>(city);

    const [chois, setChois] = useState("temp");
    const key = "180b724b7c0b49d48e495419263101";
    const [weather, setWeather] = useState<WeatherDataFetch | null>(null);
    const [sunrise, setSunrise] = useState<WeatherSunriseFetch | null>(null);
    const [change, setChange] = useState<WeatherDataChangeFetch | null>(null);
    const [sevenChange, setsevenChange] =
        useState<WeatherDataChangeFetchSeven | null>(null);
    function getDayNameShort(date: string) {
        return new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
        });
    }
    useEffect(() => {
        const fetchData = async () => {
            const hi = new WeatherDataFetch(key, city);
            await hi.fetchWeather(); // لازم await
            setWeather(hi); // خزّن الكلاس مع البيانات في state
        };
        fetchData();
    }, [city]);
    useEffect(() => {
        const fetchData = async () => {
            const hi = new WeatherDataChangeFetchSeven(key, city);
            await hi.fetchChangeWeather(); // لازم await
            setsevenChange(hi); // خزّن الكلاس مع البيانات في state
        };
        fetchData();
    }, [city]);
    useEffect(() => {
        const fetchData = async () => {
            const hi = new WeatherSunriseFetch(key, city);
            await hi.fetchSunrise(); // لازم await
            setSunrise(hi); // خزّن الكلاس مع البيانات في state
        };
        fetchData();
    }, [city]);
    useEffect(() => {
        const fetchData = async () => {
            const hi = new WeatherDataChangeFetch(key, city);
            await hi.fetchChangeWeather(); // لازم await
            setChange(hi); // خزّن الكلاس مع البيانات في state
        };
        fetchData();
    }, [city]);
    function date(): string {
        const now = new Date();

        // const hours:string = now.getHours().toString().padStart(2, "0");
        // const minutes:string = now.getMinutes().toString().padStart(2, "0");
        // const seconds:string = now.getSeconds().toString().padStart(2, "0");

        // const day:string = now.getDate().toString().padStart(2, "0");
        const month: string = (now.getMonth() + 1).toString().padStart(2, "0");
        const year: number = now.getFullYear();

        const daysOfWeek: string[] = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
        ];
        const dayName: string = daysOfWeek[now.getDay()];

        const monthsOfYear: string[] = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
        ];
        const monthName: string = monthsOfYear[now.getMonth()];
        return `${dayName}, ${monthName} ${month}, ${year}`;
    }
    return (
        <>
            <div className={styles.father}>
                <div className={styles.fatherSides}>
                    <div className={styles.leftSide}>
                        <div className={styles.search}>
                            <div>
                                <h1 className={styles.nameOfProject}>
                                    Weather Dashboard
                                </h1>
                                <p className={styles.underTheName}>{date()}</p>
                            </div>
                            <div>
                                <button
                                    aria-label="Open map"
                                    className={styles.mapDiv}
                                    onClick={() => setShowMap(true)}
                                >
                                    <MdLocationOn size={30} color="green" />
                                </button>
                                {/* نعرض الخريطة بس لما showMap = true */}
                                {/* {showMap && (
                                    <div
                                        style={{
                                            position: "fixed",
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            backgroundColor: "rgba(0,0,0,0.6)",
                                            display: "flex",
                                            flexDirection:"column",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            zIndex: 9999,
                                        }}
                                    >
                                        
                                        <div
                                            style={{
                                                width: "80%",
                                                height: "62%",
                                                background: "black",
                                                borderRadius: "12px",
                                                padding: "10px",
                                            }}
                                        >
                                            <button className={styles.close}
                                                onClick={() =>
                                                    setShowMap(false)
                                                }
                                            >
                                                X
                                            </button>
                                            <MapPicker
                                                onSelectLocation={
                                                    handleLocationSelect
                                                }
                                            />
                                        </div>
                                    </div>
                                )} */}
                                {showMap && (
                                    <div className={styles.mapOverlay}>
                                        <div className={styles.mapContainer}>
                                            <button
                                                className={styles.mapCloseBtn}
                                                onClick={() =>
                                                    setShowMap(false)
                                                }
                                            >
                                                X
                                            </button>
                                            <div
                                                className={
                                                    styles.mapPickerWrapper
                                                }
                                            >
                                                <MapPicker
                                                    onSelectLocation={
                                                        handleLocationSelect
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div>
                                <CitySearch
                                    apiKey={key}
                                    onSelectCity={(city) => {
                                        setCity(city);
                                        setSelectedCity(city); // لتعرض الاسم
                                    }}
                                />
                            </div>
                        </div>
                        <div className={styles.todayData}>
                            <div className={styles.leftTodayData}>
                                <div className={styles.mainShape}>
                                    <div className={styles.shape}>
                                        <img src={weather?.icon} alt="" />
                                    </div>
                                    <div className={styles.besideShape}>
                                        <h1>{weather?.temp_c}°</h1>
                                        <p>{weather?.text}</p>
                                    </div>
                                </div>
                                <div className={styles.underMainShape}>
                                    <div className={styles.high}>
                                        <span>
                                            <WiDaySunny
                                                size={30}
                                                color="orange"
                                            />
                                        </span>
                                        <span className={styles.iconhighlow}>
                                            High{" "}
                                            <span
                                                style={{
                                                    color: "white",
                                                    marginLeft: "5px",
                                                }}
                                            >
                                                {change?.maxtemp_c}°
                                            </span>
                                        </span>
                                    </div>
                                    <div className={styles.low}>
                                        <span>
                                            <WiCloud
                                                size={30}
                                                color="#4f9bfb"
                                            />
                                        </span>
                                        <span className={styles.iconhighlow}>
                                            Low{" "}
                                            <span
                                                style={{
                                                    color: "white",
                                                    marginLeft: "5px",
                                                }}
                                            >
                                                {change?.mintemp_c}°
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.rightTodayData}>
                                <p>Feels like</p>
                                <div>{weather?.feelslike_c}°</div>
                                <div
                                    style={{ marginTop: "48px" }}
                                    className={styles.cityName}
                                >
                                    {selectedCity}
                                </div>
                            </div>
                        </div>
                        <div className={styles.chartDiv}>
                            <div className={styles.aboveChart}>
                                <div className={styles.nameChart}>
                                    Weather Trend
                                </div>
                                <div className={styles.choises}>
                                    <span
                                        onClick={() => {
                                            setChois("temp");
                                        }}
                                        className={
                                            chois == "temp"
                                                ? styles.choisesone
                                                : styles.chois
                                        }
                                    >
                                        {" "}
                                        <span>
                                            <WiThermometer
                                                // style={{ marginLeft: "15px" }}
                                                size={35}
                                                color={
                                                    chois == "temp"
                                                        ? "orange"
                                                        : "grey"
                                                }
                                            />
                                        </span>{" "}
                                        <span className={styles.spanChois}>
                                            Temperature
                                        </span>
                                    </span>
                                    <span
                                        onClick={() => {
                                            setChois("rain");
                                        }}
                                        className={
                                            chois == "rain"
                                                ? styles.choisesone
                                                : styles.chois
                                        }
                                    >
                                        <span>
                                            <WiShowers
                                                // style={{ marginLeft: "5px" }}
                                                size={35}
                                                color={
                                                    chois == "rain"
                                                        ? "#3b82f6"
                                                        : "grey"
                                                }
                                            />
                                        </span>
                                        <span className={styles.spanChois}>
                                            Rain Intensity
                                        </span>
                                    </span>
                                    <span
                                        onClick={() => {
                                            setChois("wind");
                                        }}
                                        className={
                                            chois == "wind"
                                                ? styles.choisesone
                                                : styles.chois
                                        }
                                    >
                                        {" "}
                                        <span>
                                            <WiStrongWind
                                                // style={{ marginLeft: "12px" }}
                                                size={35}
                                                color={
                                                    chois == "wind"
                                                        ? "#0e94af"
                                                        : "grey"
                                                }
                                            />
                                        </span>{" "}
                                        <span className={styles.spanChois}>
                                            Wind Speed
                                        </span>
                                    </span>
                                </div>
                            </div>
                            {chois == "temp" && (
                                <div className={styles.theChart}>
                                    <WeatherChart change={change?.hour} />
                                </div>
                            )}
                            {chois == "rain" && (
                                <div className={styles.theChart}>
                                    <ChartRain change={change?.hour} />
                                </div>
                            )}
                            {chois == "wind" && (
                                <div className={styles.theChart}>
                                    <ChartWind change={change?.hour} />
                                </div>
                            )}
                        </div>
                        <div className={styles.changeUnder}>
                            <h2>Hourly Forecast</h2>
                            <div className={styles.containerChange}>
                                {change?.hour?.map((ele) => {
                                    return (
                                        <div className={styles.divChangeUnder}>
                                            <span className={styles.timeChange}>
                                                {ele.time.split(" ")[1]}
                                            </span>
                                            <img
                                                style={{
                                                    width: "50px",
                                                    height: "50px",
                                                }}
                                                src={ele.condition.icon}
                                                alt=""
                                            />
                                            <span className={styles.tempChange}>
                                                {ele.temp_c}°
                                            </span>
                                            <span className={styles.rainChange}>
                                                <span>
                                                    <WiShowers
                                                        // style={{ marginLeft: "5px" }}
                                                        size={20}
                                                        color="#3b82f6"
                                                    />
                                                </span>
                                                <span
                                                    style={{ color: "#3b82f6" }}
                                                >
                                                    {ele.chance_of_rain}%
                                                </span>
                                            </span>
                                            <span className={styles.windChange}>
                                                <span>
                                                    <WiStrongWind
                                                        size={20}
                                                        color="grey"
                                                    />
                                                </span>
                                                <span style={{ color: "grey" }}>
                                                    {ele.wind_kph}mph
                                                </span>
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div className={styles.rightSide}>
                        <div className={styles.weatherDetails}>
                            <h2>Weather Details</h2>
                            <div className={styles.container}>
                                <div className={styles.fatherData}>
                                    <span>
                                        <WiShowers size={25} color="#3b82f6" />
                                    </span>
                                    <span className={styles.last}>
                                        Humidity
                                    </span>
                                    <div className={styles.lastLast}>
                                        {weather?.humidity}%
                                    </div>
                                </div>
                                <div className={styles.fatherData}>
                                    <span>
                                        <WiStrongWind
                                            size={25}
                                            color="#00d3f3"
                                        />
                                    </span>
                                    <span className={styles.last}>
                                        Wind Speed
                                    </span>
                                    <div className={styles.lastLast}>
                                        {weather?.wind_kph} mph
                                    </div>
                                </div>
                                <div className={styles.fatherData}>
                                    <span>
                                        <MdVisibility
                                            size={20}
                                            color="#b473f4"
                                        />
                                    </span>
                                    <span className={styles.last}>
                                        Visibility
                                    </span>
                                    <div className={styles.lastLast}>
                                        {weather?.visibility_km} km
                                    </div>
                                </div>
                                <div className={styles.fatherData}>
                                    <span>
                                        <WiBarometer
                                            size={25}
                                            color="#08cd6b"
                                        />
                                    </span>
                                    <span className={styles.last}>
                                        Pressure
                                    </span>
                                    <div className={styles.lastLast}>
                                        {weather?.pressure_mb} mb
                                    </div>
                                </div>
                                <div className={styles.fatherData}>
                                    <span>
                                        <WiSunrise size={25} color="#ff8904" />
                                    </span>
                                    <span className={styles.last}>Sunrise</span>
                                    <div className={styles.lastLast}>
                                        {sunrise?.sunrise}
                                    </div>
                                </div>
                                <div className={styles.fatherData}>
                                    <span>
                                        <WiSunset size={25} color="#f762b4" />
                                    </span>
                                    <span className={styles.last}>Sunset</span>
                                    <div className={styles.lastLast}>
                                        {sunrise?.sunset}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.lastRight}>
                            <h2>7-Day Forecast</h2>
                            <div className={styles.daysRight}>
                                {sevenChange?.days?.map((ele) => {
                                    return (
                                        <div className={styles.divOfDays}>
                                            <div className={styles.partOneDays}>
                                                <span style={{color:"white" , fontWeight:"bold"}}>
                                                    {getDayNameShort(ele.date)}
                                                </span>
                                                <img
                                                    src={ele.day.condition.icon}
                                                    alt=""
                                                />
                                                <span style={{color:"rgb(40, 167, 173)"}}>
                                                    {
                                                        ele.day
                                                            .daily_chance_of_rain
                                                    }
                                                    %
                                                </span>
                                            </div>
                                            <div className={styles.partTwoDays}>
                                                <span style={{color:"grey"}}>
                                                    {ele.day.mintemp_c}°
                                                </span>
                                                <span
                                                    className={styles.tempDays}
                                                ></span>
                                                <span
                                                    className={styles.tempDayss}
                                                ></span>
                                                <span style={{color:"orange"}}>
                                                    {ele.day.maxtemp_c}°
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
