export interface ApiError {
  response?: {
    status: number;
    data: {
      error?: string;
      message?: string;
      code?: number;
    };
  };
  message?: string;
}

export interface AuthResult {
  success: boolean;
  message?: string;
  code?: number;
  type?: string;
}