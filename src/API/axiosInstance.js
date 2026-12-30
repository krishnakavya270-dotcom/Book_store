import axios from 'axios'

const axiosInstance = axios.create({
      baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    timeout:10000
})
axiosInstance.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)
//global error handling
axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("API response received");
        return response     
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if(status===401){
                console.log("unauthorized access");   
            }else if(status===404){
                console.log("API or user not found");   
            }else if(status===500){
                console.log("server error");    
            }else if(error.request){
                return error.request
            }
        else {
            console.log("Error",error.message);    
        }
    }
        return Promise.reject(error)
    }
)
export default axiosInstance