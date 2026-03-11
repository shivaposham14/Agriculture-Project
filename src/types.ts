export interface SensorData {
  moisture: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  ec: number;
  temperature: number;
}

export type RiskLevel = 'low' | 'medium' | 'high';

export interface CropRisk {
  level: RiskLevel;
  score: number;
  message: string;
  action: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  windSpeed: number;
  rainProbability: number;
  uvIndex: number;
  forecast: {
    day: string;
    temp: number;
    icon: string;
  }[];
}

export interface Alert {
  id: string;
  type: 'pest' | 'weather' | 'irrigation' | 'market';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  voiceUrl?: string;
}

export interface CropInfo {
  id: string;
  name: string;
  type: string;
  sowingDate: string;
  health: number; // NDVI 0-100
}
