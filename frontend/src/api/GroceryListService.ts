import axios, { AxiosInstance, AxiosResponse } from "axios";
import UserService from "./UserService";

const API_URL = import.meta.env.VITE_USER_GROCERY_LIST_SERVICE_URL;

if (!API_URL) {
  throw new Error("VITE_USER_GROCERY_LIST_SERVICE_URL environment variable is not set");
}

export interface GroceryListSummary {
  id: number;             
  name: string;
  createdAt: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
}

export interface GroceryItem {
  productId: string;
}

export interface GroceryList {
  id?: number;
  name: string;
  items: ProductDTO[];     
  createdAt?: string;
}

export interface CreateGroceryListDTO {
  name: string;
  productIds: string[];
}

class GroceryListService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // automatically attach token to every request
    this.api.interceptors.request.use((config) => {
      const token = UserService.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  // Create a new grocery list
  async createGroceryList(dto: CreateGroceryListDTO): Promise<GroceryList> {
    const response = await this.api.post("/", dto);
    return response.data;
  }

  // Get all grocery lists (summaries)
  async getAllGroceryLists(): Promise<GroceryListSummary[]> {
    const response = await this.api.get("/");
    return response.data;
  }

  // Get one grocery list (with items)
  async getGroceryListById(id: number): Promise<GroceryList> {
    const response = await this.api.get(`/${id}`);
    return response.data;
  }
}

export default new GroceryListService();