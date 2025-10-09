/**
 * User type from JSONPlaceholder API
 */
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

/**
 * Create user payload (without id)
 */
export type CreateUserPayload = Omit<User, 'id'>;

/**
 * Update user payload (all fields optional except id)
 */
export type UpdateUserPayload = Partial<Omit<User, 'id'>> & { id: number };

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  status: number;
  statusText: string;
}

/**
 * API error response
 */
export interface ApiError {
  message: string;
  status: number;
}
