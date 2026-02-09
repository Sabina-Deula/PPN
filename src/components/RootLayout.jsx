// components/RootLayout.jsx
import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import TopNavbar from './TopNavbar'
import Footer from './Footer'

export default function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Fixed headers */}
      <div className="flex-shrink-0 z-50 relative">
        <TopNavbar />
        <Navbar />
      </div>
      
      {/* Main content - grows to fill space */}
      <main className="flex-grow relative">
        <Outlet />
      </main>
      
      {/* Footer - stays at bottom */}
      <div className="relative z-50">
        <Footer />
      </div>
    </div>
  )
}