export class WeatherDataFetch {
    private readonly key: string;
    private city?: string;
    private lat?: number;
    private lon?: number;
    private readonly BASE_URL: string = "https://api.weatherapi.com/v1";
    icon?: string;
    text?: string;
    temp_c?: number;
    temp_f?: number;
    feelslike_c?: number;
    feelslike_f?: number;
    wind_kph?: number;
    humidity?: number;
    visibility_km?: number;
    pressure_mb?: number;
cityName?: string;

    constructor(key: string, city?: string, lat?: number, lon?: number) {
        this.key = key;
        this.city = city;
        this.lat = lat;
        this.lon = lon;}
        async fetchWeather() {
        let query = "";
        if (this.city) {
            query = this.city;
        } else if (this.lat !== undefined && this.lon !== undefined) {
            query = `${this.lat},${this.lon}`;
        } else {
            throw new Error("City or coordinates must be provided");
        }

        const res = await fetch(`${this.BASE_URL}/current.json?key=${this.key}&q=${query}`);
        const data = await res.json();

        this.icon = data.current.condition.icon;
        this.text = data.current.condition.text;
        this.temp_c = data.current.temp_c;
        this.temp_f = data.current.temp_f;
        this.feelslike_c = data.current.feelslike_c;
        this.feelslike_f = data.current.feelslike_f;
        this.humidity = data.current.humidity;
        this.wind_kph = data.current.wind_kph;
        this.visibility_km = data.current.vis_km;
        this.pressure_mb = data.current.pressure_mb;
            this.cityName = data.location.name; // اسم المدينة اللي رجعته API

    }
}
