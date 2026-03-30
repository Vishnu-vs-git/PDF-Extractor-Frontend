import { apiClient } from "../api-client/axios";
import { AuthRoutes } from "../constants/routes/authRoutes";
import type { LoginForm } from "../pages/Login";
import type { SignupForm } from "../utils/validators";


export const authService = {
  signUp: (payload :SignupForm) => apiClient.post(AuthRoutes.userSignup,payload,{}),
  login :(payload:LoginForm) => apiClient.post(AuthRoutes.userLogin,payload,{}),
  logout:() => apiClient.post(AuthRoutes.userLogout,{},{withCredentials:true}),
  checkAuth:() => apiClient.get(AuthRoutes.checkAuth,{withCredentials:true})
}