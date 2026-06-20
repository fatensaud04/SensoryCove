import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Orders from './pages/Orders'


const router = createBrowserRouter(
    [
      {path:'/', element:<Home/>},
      {path:'/orders', element:<Orders/>}
    ]
  );

function App() {

  return (
    <RouterProvider router={router}/>
  )
}

export default App
