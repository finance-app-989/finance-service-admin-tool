export interface VerifyTokenResponse {
  userId: string;
  email: string;
  role: string;
  isValid: boolean;
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
}

export interface VerifyTokenRequest {
  token: string;
  userId: string;
}
