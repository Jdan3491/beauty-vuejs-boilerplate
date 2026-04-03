import axios from 'axios'

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Esempio di intercettore per request (es. token auth)
httpClient.interceptors.request.use((config) => {
  // const token = useAuthStore().token
  // if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Esempio di intercettore response per error management
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Gestione errori globale
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)
