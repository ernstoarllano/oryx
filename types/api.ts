export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface CreateUserRequest {
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  id: number;
}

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

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface CreateTodoRequest {
  userId: number;
  title: string;
  completed?: boolean;
}

export interface UpdateTodoRequest extends Partial<CreateTodoRequest> {
  id: number;
}
