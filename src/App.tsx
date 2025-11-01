//CSS
import './App.css'
//react-router
import { Routes, Route } from "react-router-dom"
//layouts
import AuthLayout from "./layouts/AuthLayout/AuthLayout"

function App() {

  return (
    <Routes>
      <Route path="auth" element={<AuthLayout/>}>
      </Route>
    </Routes>
  )
}

export default App