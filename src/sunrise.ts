export class WeatherSunriseFetch {
    private readonly key: string;
    private city?: string;
    private lat?: number;
    private lon?: number;
    private readonly BASE_URL: string = "https://api.weatherapi.com/v1";

    sunrise?: string;
    sunset?: string;
    moonrise?: string;
    moonset?: string;

    constructor(key: string, city?: string, lat?: number, lon?: number) {
        this.key = key;
        this.city = city;
        this.lat = lat;
        this.lon = lon;
    }
        async fetchSunrise() {
        let query = "";
        if (this.city) {
            query = this.city;
        } else if (this.lat !== undefined && this.lon !== undefined) {
            query = `${this.lat},${this.lon}`;
        } else {
            throw new Error("City or coordinates must be provided");
        }

        const res = await fetch(
            `${this.BASE_URL}/astronomy.json?key=${this.key}&q=${query}`
        );
        const data = await res.json();

        this.sunrise = data.astronomy.astro.sunrise;
        this.sunset = data.astronomy.astro.sunset;
        this.moonrise = data.astronomy.astro.moonrise;
        this.moonset = data.astronomy.astro.moonset;
    }
}

