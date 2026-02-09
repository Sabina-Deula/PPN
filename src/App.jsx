import React from 'react';
import { useState, useEffect } from 'react';
import {createBrowserRouter, Route, RouterProvider} from 'react-router-dom';
import './App.css';
import RootLayout from './components/RootLayout';
import Navbar from './components/Navbar';
import TopNavbar from './components/TopNavbar';
import HomePage from './pages/HomePage';
import { performanceUtils } from './data/appdata';
import Footer from './components/Footer';


function App() {
   useEffect(() => {
    performanceUtils.lazyLoadImages();
  }, []);
  
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout/>,
    children: [
      {
        path: '/',
        element: <HomePage/>
      },
      
    ]
  }
]);

return <RouterProvider router={router}/>;
}

export default App
