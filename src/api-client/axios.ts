import axios from "axios";
import Swal from "sweetalert2";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials :true
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status= error.response?.status;
    const message = error?.response?.data?.message || "Something went wrong";
    Swal.fire({
      icon: "error",
  title: "Error!",
  text: message||"Something went wrong",
    })
    if(error.config?.skipAuthToast){
      return Promise.reject(error)
    }
    
    if(status === 401){
        // Store.dispatch(logout());
        // toast.error("Session expired.Please login  again")
    }else if(status>=500){
      //  toast.error("Server error. Please try again later.")
    }else{
      //  toast.error(message)
    }

    return Promise.reject(error)
  }
)