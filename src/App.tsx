//CSS
import './App.css'
//react-router
import { Routes, Route } from "react-router-dom"
//components
import AuthLayout from "./layouts/AuthLayout/AuthLayout"
import AuthLogin from './pages/Auth/AuthLogin'

function App() {

  return (
    <Routes>
      <Route path="auth" element={<AuthLayout/>}>
        <Route path="login" element={<AuthLogin/>}/>
      </Route>
    </Routes>
  )
}

export default App