import { useEffect, useState } from "react";
import { authService } from "../services/authServices";

export function useAuth(){
  const[user,setUser] = useState(null);
  const[loading,setLoading] = useState(true);


  useEffect(() => {
    const fetchUser = async () => {
      try{
        const res = await authService.checkAuth();
        
         setUser(res.data.data)
      }catch(err){
        console.log(err)
      }finally{
        setLoading(false)
      }
    }
    fetchUser()
  },[])

  return {
    user,loading
  }
} 