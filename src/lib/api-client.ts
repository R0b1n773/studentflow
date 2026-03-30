/**
 * Authenticated API client utility
 * Automatically injects JWT token from localStorage into all requests
 */

interface ApiResponse<T> {
  data?: T;
  error?: string;
  success?: boolean;
  id?: string;
  [key: string]: any;
}

async function apiCall<T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      // Token expired or invalid, clear it
      if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken');
        window.location.href = '/auth/login';
      }
      throw new Error('Unauthorized');
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `API error: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

export const apiClient = {
  get: <T>(url: string) => apiCall<T>(url, { method: 'GET' }),

  post: <T>(url: string, body: any) =>
    apiCall<T>(url, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  patch: <T>(url: string, body: any) =>
    apiCall<T>(url, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),

  delete: <T>(url: string) =>
    apiCall<T>(url, { method: 'DELETE' }),
};
