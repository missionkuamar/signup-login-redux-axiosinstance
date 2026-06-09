import Login from "./components/Login"
import Singup from "./components/Singup"
import { createBrowserRouter, RouterProvider } from "react-router-dom"


const browserRouter = createBrowserRouter([
  {
    path: '/singup',
    element: <Singup />
  },
  {
    path: '/login',
    element: <Login />
  }
])
function App() {
  
  return (
    <>
     <RouterProvider router={browserRouter}  />
    </>
  )
}

export default App
