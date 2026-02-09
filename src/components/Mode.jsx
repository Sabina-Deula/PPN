import React from 'react';
import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const Mode = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  return (
     <div className='h-full flex items-center justify-center flex-col gap-4 transition-all ease-in-out dark:bg-gray-900'>
    <button
    onClick={toggleTheme}
    className='rounded-full p-2 shadow-md shadow-green-400 cursor-pointer text-gray-600 hover:text-yellow-400 transition-all ease-in-out dark:bg-white dark:shadow-amber-400 dark:hover:text-amber-400'>{theme === 'light' ? <Moon/> : <Sun/>}
    </button>
    <div className='dark:text-white'>
      {theme === 'light' ? '🔆Bright Mode Activated': '🌙Welcome to the dark side'}
    </div>
    </div>
  )
}

export default Mode
