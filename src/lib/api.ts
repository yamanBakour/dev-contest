import axiosInstance from "./axios";

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
  success: boolean;
}

export interface PaginatedResponse<T = any> extends ApiResponse<T> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: any;
}

class ApiService {
  // Generic GET request
  async get<T = any>(url: string, params?: any): Promise<ApiResponse<T>> {
    const response = await axiosInstance.get<ApiResponse<T>>(url, { params });
    return response.data;
  }

  // Generic POST request
  async post<T = any>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    const response = await axiosInstance.post<ApiResponse<T>>(
      url,
      data,
      config
    );
    return response.data;
  }

  // Generic PUT request
  async put<T = any>(url: string, data?: any): Promise<ApiResponse<T>> {
    const response = await axiosInstance.put<ApiResponse<T>>(url, data);
    return response.data;
  }

  // Generic PATCH request
  async patch<T = any>(url: string, data?: any): Promise<ApiResponse<T>> {
    const response = await axiosInstance.patch<ApiResponse<T>>(url, data);
    return response.data;
  }

  // Generic DELETE request
  async delete<T = any>(url: string, params?: any): Promise<ApiResponse<T>> {
    const response = await axiosInstance.delete<ApiResponse<T>>(url, {
      params,
    });
    return response.data;
  }

  // File upload with progress
  async upload<T = any>(
    url: string,
    formData: FormData,
    onProgress?: (progress: number) => void
  ): Promise<ApiResponse<T>> {
    const response = await axiosInstance.post<ApiResponse<T>>(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = (progressEvent.loaded / progressEvent.total) * 100;
          onProgress(progress);
        }
      },
    });
    return response.data;
  }

  // Download file
  async download(url: string, params?: any): Promise<Blob> {
    const response = await axiosInstance.get(url, {
      params,
      responseType: "blob",
    });
    return response.data;
  }

  // Set base URL (useful for dynamic API endpoints)
  setBaseURL(baseURL: string): void {
    axiosInstance.defaults.baseURL = baseURL;
  }

  // Set auth token manually (if needed)
  setAuthToken(token: string): void {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  // Remove auth token
  removeAuthToken(): void {
    delete axiosInstance.defaults.headers.common["Authorization"];
  }
}

export const apiService = new ApiService();
