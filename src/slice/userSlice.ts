import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface IUserData {
   name :string,
   id: string,
   email:string
}
export interface IUserState{
  user: IUserData|null
}

const getUserFromStorage = (): IUserData | null => {
  if(typeof window!== "undefined"){
    const stored =localStorage.getItem("userData");
    if(stored){
      return JSON.parse(stored)
    }
  }
  return null
}


const initialState:IUserState = {
  user: getUserFromStorage(),
}

const userSlice = createSlice({
  name :"user",
  initialState,
  reducers:{
    login:(state,action:PayloadAction<IUserData>) => {
     
      state.user = action.payload
  
      localStorage.setItem("userData",JSON.stringify(action.payload));
   
    },
    logout:(state) => {
       state.user =null;
       localStorage.removeItem("userData")
    }
  }

})

export const {login,logout}= userSlice.actions;
export default userSlice.reducer