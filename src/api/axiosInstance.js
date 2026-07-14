import axios from 'axios'

// Base URL diambil dari environment variable VITE_API_URL (lihat file .env)
// Contoh: VITE_API_URL=http://localhost:5000/api
const baseURL = import.meta.env.VITE_API_URL

const axiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor request: mencatat setiap request yang keluar
axiosInstance.interceptors.request.use(
  (config) => {
    const method = config.method?.toUpperCase()
    const url = `${config.baseURL ?? ''}${config.url ?? ''}`
    console.log(`[API →] ${method} ${url}`, config.data ?? '')
    // Menandai waktu mulai request untuk menghitung durasi di response
    config.metadata = { startTime: performance.now() }
    return config
  },
  (error) => {
    console.error('[API ✗] Gagal membuat request:', error.message)
    return Promise.reject(error)
  }
)

// Interceptor response: mencatat setiap response yang masuk, termasuk error
axiosInstance.interceptors.response.use(
  (response) => {
    const { config } = response
    const duration = config.metadata
      ? Math.round(performance.now() - config.metadata.startTime)
      : '?'
    console.log(
      `[API ←] ${config.method?.toUpperCase()} ${config.url} — ${response.status} (${duration}ms)`,
      response.data
    )
    return response
  },
  (error) => {
    if (error.response) {
      const { config, status, data } = error.response
      console.error(
        `[API ✗] ${config.method?.toUpperCase()} ${config.url} — ${status}`,
        data
      )
    } else if (error.request) {
      console.error('[API ✗] Tidak ada respons dari server:', error.message)
    } else {
      console.error('[API ✗] Error konfigurasi request:', error.message)
    }
    return Promise.reject(error)
  }
)

export default axiosInstance
