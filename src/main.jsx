import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Home from './views/Home.jsx';
import Services from './views/Services.jsx'
import NotFound from './views/NotFound.jsx'
import Header from './components/Header.jsx'; 
import Contact from './views/Contact.jsx'
import Wards from './views/Wards.jsx';
  
const router = createBrowserRouter([ 
  {
    path: '/',
    element: <Header />,
    errorElement: <NotFound />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/services',
        element: <Services />
      },
      {
        path: '/wards',
        element: <Wards />
      },
      {
        path: '/contact',
        element: <Contact />
      }
    ]
  },
  
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
