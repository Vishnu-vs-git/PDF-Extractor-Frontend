import axios from "axios";
import Swal from "sweetalert2";
import { logout } from "../slice/userSlice";
import {store } from"../store/store"

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials :true
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message =
      error?.response?.data?.message || "Something went wrong";

   
    if (error.config?.skipAuthToast) {
      return Promise.reject(error);
    }

    
    if (status === 401) {
      store.dispatch(logout());

      Swal.fire({
        icon: "error",
        title: "Session Expired",
        text: "Please login again",
      }).then(() => {
        window.location.href = "/login";
      });

      return Promise.reject(error);
    }


    else if (status >= 500) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Please try again later",
      });
    }

  
    else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: message,
      });
    }

    return Promise.reject(error);
  }
);