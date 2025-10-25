import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from './Layouts/Roots.jsx';
import Home from './Home/Home.jsx';
import Register from './Register/Register.jsx';
import Login from './Login/Login.jsx';

const router = createBrowserRouter([
  {
    path: "/",
   Component:Roots,
   children:[
    {
      index: true,
      Component:Home
    },

    {
      path:"register",
      Component:Register
    },
    {
      path:"login",
      Component:Login
    }
   ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
