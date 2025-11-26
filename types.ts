export enum CloudProvider {
  AWS = 'AWS',
  AZURE = 'Azure',
  GCP = 'GCP',
  GITHUB = 'GitHub Actions'
}

export enum Region {
  US_EAST = 'us-east-1',
  US_WEST = 'us-west-1',
  EU_CENTRAL = 'eu-central-1',
  ASIA_PACIFIC = 'ap-northeast-1'
}

export interface Resource {
  id: string;
  name: string;
  provider: CloudProvider;
  type: string; // e.g., "m5.large", "S3 Standard", "CI Pipeline"
  count: number;
  region: Region;
}

export interface EmissionStats {
  totalCo2Grams: number;
  equivalencyTrees: number;
  equivalencyMiles: number;
  recommendations: string[];
}

export interface GridForecastPoint {
  hour: string; // HH:00
  intensity: number; // gCO2/kWh
  rating: 'Low' | 'Medium' | 'High';
}

export interface ScheduleRecommendation {
  startTime: string;
  reason: string;
  savedEmissionPercent: number;
}

export interface SchedulerResult {
  location: string;
  forecast: GridForecastPoint[];
  recommendations: ScheduleRecommendation[];
}