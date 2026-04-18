import { useEffect, useState } from "react";
import styles from "./CitySearch.module.css";

interface City {
    id: number;
    name: string;
    region: string;
    country: string;
}

interface CitySearchProps {
    apiKey: string;
    onSelectCity: (city: string) => void;
}

const CitySearch: React.FC<CitySearchProps> = ({ apiKey, onSelectCity }) => {
    const [query, setQuery] = useState("");
    const [cities, setCities] = useState<City[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (query.length < 2) {
            setCities([]);
            return;
        }

        const timeout = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await fetch(
                    `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${query}`
                );
                const data: City[] = await res.json();
                setCities(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }, 400); // debounce

        return () => clearTimeout(timeout);
    }, [query, apiKey]);

    return (
        <div className={styles.wrapper}>
            <input
                type="text"
                placeholder="Search city..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={styles.input}
            />

            {loading && <div className={styles.loading}>Loading...</div>}

            {cities.length > 0 && (
                <div className={styles.dropdown}>
                    {cities.map((city) => (
                        <div
                            key={city.id}
                            className={styles.item}
                            onClick={() => {
                                onSelectCity(`${city.name}, ${city.country}`);
                                setQuery(`${city.name}, ${city.country}`);
                                setCities([]);
                            }}
                        >
                            <span className={styles.cityName}>
                                {city.name}
                            </span>
                            <span className={styles.country}>
                                {city.country}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CitySearch;
