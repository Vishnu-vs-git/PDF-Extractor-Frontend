import type { JSX } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Navigate } from "react-router-dom";

export default function PublicRoute({children}:{children:JSX.Element}){
  const user = useSelector((state: RootState) => state.auth.user);
  if(user){
    return <Navigate to="/dashboard" replace/>;
  }
  return  children
}