import axios, { AxiosInstance, AxiosResponse } from "axios";

const API_URL = import.meta.env.VITE_USER_SERVICE_URL;

if (!API_URL) {
  throw new Error("VITE_USER_SERVICE environment variable is not set");
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiration: string; // ISO date string
}

class UserService {
  private api: AxiosInstance;
  private token: string | null = null;
  private tokenExpiration: string | null = null;
  private username: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    const savedToken = localStorage.getItem("auth_token");
    const savedExpiration = localStorage.getItem("auth_token_expiration");
    const savedUsername = localStorage.getItem("auth_username");

    if (savedToken && savedExpiration && new Date(savedExpiration) > new Date()) {
      this.token = savedToken;
      this.tokenExpiration = savedExpiration;
      this.username = savedUsername;
      this.setAuthHeader(savedToken);
    }
    
  }

  private setAuthHeader(token: string) {
    this.api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  private clearAuthHeader() {
    delete this.api.defaults.headers.common["Authorization"];
  }

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post("/register", payload);
    return response.data;
  }

  async login(payload: LoginPayload): Promise<{ username: string }> {
    const response: AxiosResponse<AuthResponse> = await this.api.post("/login", payload);
  const { token, expiration } = response.data;

  this.token = token;
  this.tokenExpiration = expiration;
  this.username = payload.username; 

  localStorage.setItem("auth_token", token);
  localStorage.setItem("auth_token_expiration", expiration);
  localStorage.setItem("auth_username", payload.username);  
  console.log("Saved username to localStorage:", payload.username);

  this.setAuthHeader(token);

  return { username: payload.username };
  }

  logout(): void {
    this.token = null;
    this.tokenExpiration = null;

    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_token_expiration");

    this.clearAuthHeader();
  }

  setToken(token: string): void {
    this.token = token;
    this.setAuthHeader(token);
  }

  clearToken(): void {
    this.token = null;
    this.clearAuthHeader();
  }

  getToken(): string | null {
    return this.token;
  }

  getTokenExpiration(): string | null {
    return this.tokenExpiration;
  }

  isTokenValid(): boolean {
    return !!(this.token && this.tokenExpiration && new Date(this.tokenExpiration) > new Date());
  }

  getUsername(): string | null {
    return this.username;
  }

   isAuthenticated(): boolean {
    if (!this.isTokenValid()) {
      if (this.token) {
        this.logout();
      }
      return false;
    }
    return true;
  }
}

export default new UserService();