import { User } from "~/interfaces";
import { apiService } from "~/lib/api";

const TOKEN_KEY = "med_token";
const REFRESH_TOKEN_KEY = "med_refresh_token";
const USER_KEY = "med_user";

// Auth-related API endpoints
const AUTH_ENDPOINTS = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  REFRESH_TOKEN: "/auth/refresh",
  LOGOUT: "/auth/logout",
  PROFILE: "/auth/profile",
} as const;

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export const auth = {
  // Login with API call
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiService.post<AuthResponse>(
        AUTH_ENDPOINTS.LOGIN,
        credentials
      );

      if (response.success && response.data) {
        this.setAuthData(
          response.data.token,
          response.data.refreshToken,
          response.data.user
        );
      }

      return response.data;
    } catch (error) {
      this.clearAuthData();
      throw error;
    }
  },

  // Register new user
  async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      const response = await apiService.post<AuthResponse>(
        AUTH_ENDPOINTS.REGISTER,
        userData
      );

      if (response.success && response.data) {
        this.setAuthData(
          response.data.token,
          response.data.refreshToken,
          response.data.user
        );
      }

      return response.data;
    } catch (error) {
      this.clearAuthData();
      throw error;
    }
  },

  // Logout with API call
  async logout(): Promise<void> {
    try {
      // Call logout endpoint to invalidate token on server
      await apiService.post(AUTH_ENDPOINTS.LOGOUT);
    } catch (error) {
      console.error("Logout API call failed:", error);
    } finally {
      this.clearAuthData();

      // Redirect to login page
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
  },

  // Refresh token with real API call
  async refreshToken(): Promise<boolean> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      this.clearAuthData();
      return false;
    }

    try {
      const response = await apiService.post<{
        token: string;
        refreshToken: string;
      }>(AUTH_ENDPOINTS.REFRESH_TOKEN, { refreshToken });

      if (response.success && response.data) {
        localStorage.setItem(TOKEN_KEY, response.data.token);
        if (response.data.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, response.data.refreshToken);
        }

        // Update axios instance with new token
        apiService.setAuthToken(response.data.token);
        return true;
      }

      return false;
    } catch (error) {
      this.clearAuthData();
      return false;
    }
  },

  // Get user profile
  async getProfile(): Promise<User | null> {
    try {
      const response = await apiService.get<{ user: User }>(
        AUTH_ENDPOINTS.PROFILE
      );
      if (response.success && response.data) {
        localStorage.setItem(USER_KEY, JSON.stringify(response.data.user));
        return response.data.user;
      }
      return null;
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      return null;
    }
  },

  // Helper methods
  setAuthData(token: string, refreshToken: string, user: User): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    apiService.setAuthToken(token);
  },

  clearAuthData(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    apiService.removeAuthToken();
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  getUser(): User | null {
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },

  // Check if token is expired (basic implementation)
  isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) return true;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  },
};
