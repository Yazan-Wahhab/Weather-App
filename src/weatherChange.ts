export interface HourlyWeather {
    time: string;
    temp_c: number;
    temp_f: number;
    is_day: number;
    condition: {
        text: string;
        icon: string;
    };
    wind_kph: number;
    wind_mph: number;
    humidity: number;
    feelslike_c: number;
    feelslike_f: number;
    chance_of_rain: number;
    precip_mm: number;
}

export class WeatherDataChangeFetch {
    private readonly key: string;
    private city?: string;
    private lat?: number;
    private lon?: number;
    private readonly BASE_URL: string = "https://api.weatherapi.com/v1";

    maxtemp_c?: number;
    mintemp_c?: number;
    date: string | undefined;
    hour?: HourlyWeather[];

    constructor(key: string, city?: string, lat?: number, lon?: number) {
        this.key = key;
        this.city = city;
        this.lat = lat;
        this.lon = lon;
    }
        async fetchChangeWeather() {
        let query = "";
        if (this.city) {
            query = this.city;
        } else if (this.lat !== undefined && this.lon !== undefined) {
            query = `${this.lat},${this.lon}`;
        } else {
            throw new Error("City or coordinates must be provided");
        }

        const res = await fetch(
            `${this.BASE_URL}/forecast.json?key=${this.key}&q=${query}&days=1`
        );
        const data = await res.json();

        this.date = data.forecast.forecastday[0].date;
        this.hour = data.forecast.forecastday[0].hour;
        this.maxtemp_c = data.forecast.forecastday[0].day.maxtemp_c;
        this.mintemp_c = data.forecast.forecastday[0].day.mintemp_c;
    }
}

