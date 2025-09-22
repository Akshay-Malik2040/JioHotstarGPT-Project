import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css"
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Browse from './components/Browse.jsx'


const appRouter=createBrowserRouter([
  { path:"/",
    element: <App/>
  },
  {
    path:'/browse',
    element:<Browse/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>
)
