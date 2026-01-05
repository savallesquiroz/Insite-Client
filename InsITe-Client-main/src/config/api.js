// Centralized API configuration
const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  TIMEOUT: 10000, // 10 seconds
};

// Get auth token from localStorage
export const getAuthToken = () => localStorage.getItem("token");

// Default headers for API requests
export const getDefaultHeaders = () => ({
  "Content-Type": "application/json",
  ...(getAuthToken() && { "Authorization": `Bearer ${getAuthToken()}` })
});

// API request wrapper with error handling
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const config = {
    ...options,
    headers: {
      ...getDefaultHeaders(),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      let errorMessage = 'Network response was not ok';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (e) {
        // If we can't parse the error response, use the status text
        errorMessage = response.statusText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }
    
    // Handle empty responses (like DELETE requests)
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    }
    
    return { success: true };
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
};

// Specific API methods
export const API = {
  // Auth endpoints
  auth: {
    login: (credentials) => 
      apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
      }),
  },

  // User endpoints
  users: {
    updateTheme: (userId, theme) =>
      apiRequest(`/users/${userId}/theme`, {
        method: 'PATCH',
        body: JSON.stringify({ theme })
      }),
    
    getByEmail: (email) =>
      apiRequest(`/admin/users/email/${encodeURIComponent(email)}`),
    
    getAll: (search = '') =>
      apiRequest(`/admin/users${search ? `?search=${encodeURIComponent(search)}` : ''}`),
    
    create: (userData) =>
      apiRequest('/admin/users', {
        method: 'POST',
        body: JSON.stringify(userData)
      }),
    
    delete: (userId) =>
      apiRequest(`/admin/users/${userId}`, {
        method: 'DELETE'
      }),
  },

  // Ticket endpoints
  tickets: {
    getAll: () => apiRequest('/tickets'),
    
    create: (ticketData) =>
      apiRequest('/tickets', {
        method: 'POST',
        body: JSON.stringify(ticketData)
      }),
    
    update: (ticketId, updateData) =>
      apiRequest(`/tickets/${ticketId}`, {
        method: 'PATCH',
        body: JSON.stringify(updateData)
      }),
    
    addUpdate: (ticketId, message) =>
      apiRequest(`/tickets/${ticketId}/updates`, {
        method: 'POST',
        body: JSON.stringify({ message })
      }),
  },

  // Asset endpoints
  assets: {
    getAll: () => apiRequest('/assets'),
    
    create: (assetData) =>
      apiRequest('/assets', {
        method: 'POST',
        body: JSON.stringify(assetData)
      }),
    
    update: (assetId, assetData) =>
      apiRequest(`/assets/${assetId}`, {
        method: 'PATCH',
        body: JSON.stringify(assetData)
      }),
    
    delete: (assetId) =>
      apiRequest(`/assets/${assetId}`, {
        method: 'DELETE'
      }),
  },
};

export default API_CONFIG;
