export interface WeatherData {
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];

  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };

  wind: {
    speed: number;
  };

  visibility: number;

  sys: {
    country: string;
  };

  name: string;
}