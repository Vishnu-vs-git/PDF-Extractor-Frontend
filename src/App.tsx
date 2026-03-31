import { BrowserRouter, Route, Routes } from "react-router-dom"
import Signup from "./pages/SignUp"
import Login from "./pages/Login"
import Header from "./pages/Header"
import Home from "./pages/LandingPage"
import ProtectedRoute from "./pages/ProtectedRoute"
import Dashboard from "./pages/Dashboard"
import PublicRoute from "./pages/PublicRoute"


function App() {
  
  return (
  <BrowserRouter>
  <Header />
   <Routes>
   

    <Route path="/" element={
      <PublicRoute>

        <Home />
      </PublicRoute>
      } />
     <Route path="/signup" element={
      <PublicRoute>

        <Signup/>
      </PublicRoute>
      }/>
     <Route path="/login" element={
      <PublicRoute>

        <Login/>
      </PublicRoute>
      }/>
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
