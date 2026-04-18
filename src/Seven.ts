interface DailyWeather {
    date: string;
    day: {
        maxtemp_c: number;
        mintemp_c: number;
        avgtemp_c: number;
        condition: {
            text: string;
            icon: string;
        };
        daily_chance_of_rain: number;
    };
}

export class WeatherDataChangeFetchSeven {
    private readonly key: string;
    private city?: string;
    private lat?: number;
    private lon?: number;
    private readonly BASE_URL: string = "https://api.weatherapi.com/v1";

    days?: DailyWeather[];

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
            `${this.BASE_URL}/forecast.json?key=${this.key}&q=${query}&days=7`
        );
        const data = await res.json();
        this.days = data.forecast.forecastday;
    }
}
