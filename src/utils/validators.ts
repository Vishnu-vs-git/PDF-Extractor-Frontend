import type { LoginForm } from "../pages/Login";


export interface SignupForm {
  name :string;
  email:string;
  password:string;
  confirmPassword: string
}
export interface SignupErrors {
  name?: string;
  email?:string;
  password?:string;
  confirmPassword?:string
}
export interface LoginErrors {
  name?: string;
  email?:string;
  password?:string;
  confirmPassword?:string
}


export const validateSignup = (form: SignupForm): SignupErrors => {
  const errors : SignupErrors = {};
  const nameRegex = /^[A-Z][a-zA-Z\s]{2,14}$/;
  if(!form.name) {
    errors.name = "Name is required"
  }else if(!nameRegex.test(form.name)){
    errors.name ="Must start with capital,max 15 chars, no numbers";
  }else if(form.name.length<3){
    errors.name ="Minimum 3 words required"
  }

  const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!form.email){
    errors.email = "Email is required";
  }else if(!emailRegex.test(form.email)){
    errors.password = "Invalid email format";
  }

   const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    if(!form.password){
      errors.password ="Password is required"
    }else if(!passwordRegex.test(form.password)){
       errors.password = "8-15 chars, 1 uppercase, 1 number, 1 special char";
    }

     if (!form.confirmPassword) {
    errors.confirmPassword = "Confirm your password";
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

export const validateLogin = (form : LoginForm) => {
  const errors:LoginErrors ={};
  const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!form.email){
    errors.email = "Email is required";
  }else if(!emailRegex.test(form.email)){
    errors.password = "Invalid email format";
  }

   const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    if(!form.password){
      errors.password ="Password is required"
    }else if(!passwordRegex.test(form.password)){
       errors.password = "8-15 chars, 1 uppercase, 1 number, 1 special char";
    }

 return errors
}