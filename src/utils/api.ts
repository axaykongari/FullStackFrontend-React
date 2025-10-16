import axios,{AxiosRequestConfig}from'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
api.interceptors.request.use((cfg:AxiosRequestConfig)=>{const t=localStorage.getItem('token');if(t){if(cfg.headers&&'set'in cfg.headers){/*@ts-ignore*/cfg.headers.set('Authorization',`Bearer ${t}`);}else{(cfg.headers as any)={...cfg.headers,Authorization:`Bearer ${t}`};}}return cfg;});
export default api;