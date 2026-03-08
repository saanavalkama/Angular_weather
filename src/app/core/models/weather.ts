export interface Weather {
  name: string;
  lat: number;
  lon: number;
  temp_c: number;
  temp_f: number;
  icon: string;
  humidity: number;
  wind_kph: number;
  wind_mph: number;
  forecastDays: ForecastDay[];
}

export interface ForecastDay {
  date: string;
  day: {
    avgtemp_c: number;
    avgtemp_f: number;
    condition: {
      icon: string;
    };
  };
}


