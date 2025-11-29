import axios from  'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
})

api.interceptors.request.use(config => {
    const userString = localStorage.getItem('user')
    if (userString) {
    const user = JSON.parse(userString);
    // 💡 IMPORTANTE: Extrair o accessToken
    const token = user.accessToken; 
    
    if (token) {
        // Formato padrão: "Bearer " + token
        config.headers.Authorization = `Bearer ${token}`; 
    }
  }
    return config
}, error => {
    return Promise.reject(error)
})

export default api