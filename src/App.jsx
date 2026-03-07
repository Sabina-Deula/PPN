// App.jsx
import React from 'react';
import { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import RootLayout from './components/RootLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RequestDemo from './components/ui/RequestDemo';
import { performanceUtils } from './data/appdata';
import VideoBackground from './components/VideoBackground'; // ← IMPORT the component
import IoTSolutionsPage from './pages/IoTSolutionsPage';
import ProductsPage from './pages/ProductsPage';

function App() {
  useEffect(() => {
    performanceUtils.lazyLoadImages();
  }, []);
  
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          path: '/',
          element: <HomePage />
        },
         {
          path: 'about',
          element: <AboutPage />
        },
        {
          path: '/request-demo',
          element: <RequestDemo />
        },
         {
          path: '/iot-solutions',
          element: <IoTSolutionsPage />
        },
         {
          path: '/products',
          element: <ProductsPage />
        }
      ]
    }
  ]);

  return (
    <>
      {/* ← USE the component here */}
      <VideoBackground />
      
      {/* Content above video */}
      <div className="relative z-10">
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;