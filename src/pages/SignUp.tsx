import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateSignup, type SignupErrors, type SignupForm } from "../utils/validators";
import { authService } from "../services/authServices";


export default function Signup() {
  const navigate = useNavigate();
  const[form,setForm] = useState<SignupForm>({
     name:"",
     email:"",
     password:"",
     confirmPassword:""
  })
  const[errors,setErrors] = useState<SignupErrors>({});
  const[loading,setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const{name,value} = e.target;
      setForm(((prev) => ({
        ...prev,
        [name as keyof SignupForm]:value
      })))
      
      setErrors((prev) => ({
        ...prev,
        [name as keyof SignupErrors]: undefined
      }))
  }
  const handleSubmit = async () => {
     const validationErrors = validateSignup(form);
     if(Object.keys(validationErrors).length>0){
       setErrors(validationErrors);
       return
     }
     setErrors({})
     setLoading(true);
     try{
       const result = await authService.signUp(form);
      if(result) navigate("/login")
     }catch(err){
        console.log(err)
     }finally {
  setLoading(false);
}

  }

  return (
    <div>
       <h2>SignUp</h2>
       <input name="name" placeholder="Name" onChange={handleChange}  />
       {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
       <input name="email" placeholder="Email" onChange={handleChange}/>
        {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
       <input name="password" type="password" placeholder="Password" onChange={handleChange}/>
        {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
       <input name="confirmPassword" type="password" placeholder="ConfirmPassword" onChange={handleChange}/>
        {errors.confirmPassword && <p style={{color:"red"}}>{errors.confirmPassword}</p>}
       <button type="submit" onClick={handleSubmit}>{loading ?"Submitting":"submit"}</button>
    </div>
  )

}