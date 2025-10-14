export interface ApiResponse<T> {
  data: T;
  status: number;
  statusText: string;
}

export interface ApiError {
  message: string;
  status: number;
  statusText: string;
}

export interface DataPoint {
  date: string;
  dataQuality: number;
  schemaDrift: number;
}

export interface DataQualityScore {
  score: number;
  change: number;
}

export interface SchemaDriftAlerts {
  alerts: number;
}

export interface PipelineHealth {
  successRate: number;
  uptime: number;
}

export interface AIModelAccuracy {
  accuracy: number;
  drift: number;
}

export interface KPIMetrics {
  dataQualityScore: DataQualityScore;
  schemaDriftAlerts: SchemaDriftAlerts;
  pipelineHealth: PipelineHealth;
  aiModelAccuracy: AIModelAccuracy;
}
