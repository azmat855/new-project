import axios from 'axios';

const baseURL=import.meta.env.VITE_API_URL;
if(!baseURL)throw new Error('VITE_API_URL is missing. Add it to the Frontend environment configuration.');

const api=axios.create({baseURL});
api.interceptors.request.use(config=>{const token=localStorage.getItem('token');if(token)config.headers.Authorization=`Bearer ${token}`;return config});
api.interceptors.response.use(response=>response,error=>Promise.reject(error.response?.data||error));
export default api;
