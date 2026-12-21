import axios from "axios";

const axiosInstance = axios.create({
    baseURL:"https://ai-resume-builder-server-1-yk0v.onrender.com",
    timeout: 10000
})


// global error handling
axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("API response Recived!!");
        return response
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if(status==401){
                console.log("unauthorized Access - redirect to Login page");               
            }else if(status==404){
                console.log("API not Found");                
            }else if(status==500){
                console.log("Server Error");               
            }else{
                console.log("Error"+ error.message);                
            }
            return Promise.reject(error)
        }
    }
)


export default axiosInstance