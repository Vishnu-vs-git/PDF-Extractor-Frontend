import { BrowserRouter, Route, Routes } from "react-router-dom"
import Signup from "./pages/SignUp"
import Login from "./pages/Login"
import Header from "./pages/Header"
import Home from "./pages/LandingPage"
import ProtectedRoute from "./pages/ProtectedRoute"
import Dashboard from "./pages/Dashboard"


function App() {
  
  return (
  <BrowserRouter>
  <Header />
   <Routes>
   

    <Route path="/" element={<Home />} />
     <Route path="/signup" element={<Signup/>}/>
     <Route path="/login" element={<Login/>}/>
     <Route path="/dashboard" element={
      
      <ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>
     }
     />
   </Routes>
  </BrowserRouter>
  )
}

export default App
