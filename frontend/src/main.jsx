import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

import App          from './App.jsx';
import Home         from './Components/Home.jsx';
import Products     from './Components/Products.jsx';
import AddProduct   from './Components/AddProduct.jsx';
import UpdateProduct from './Components/UpdateProduct.jsx';
import Logout       from './Components/Logout.jsx';
import Signup       from './Components/Signup.jsx';
import Login       from './Components/Login.jsx';
import PrivateComponent from './Components/PrivateComponent.jsx';

import 'bootstrap/dist/css/bootstrap.min.css';
import './app.css';

/* ------------------------------------------- *
   ROUTER
 * ------------------------------------------- */

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,       // your main shell (navbar etc.)
    children: [
      /* ---------- GUEST‑ONLY (public) ---------- */
      {
        path: '/signup',
        element: <Signup />,
      },
      {
        path: '/login',
        element: <Login />,
      },

      /* ---------- EVERY OTHER ROUTE IS PRIVATE ---------- */
      {
        element: <PrivateComponent />, // <-- guard wrapper
        children: [
          { index: true,      element: <Home /> },      // "/"
          { path: 'home',     element: <Home /> },
          { path: 'products', element: <Products /> },
          { path: 'addProduct', element: <AddProduct /> },
          { path: 'updateProduct/:id', element: <UpdateProduct /> },
          { path: 'logout',   element: <Logout /> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
