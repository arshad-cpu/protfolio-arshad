
import React, { useContext } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { ThemeContext } from '../context/ThemeContext'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const { darkMode, setDarkMode } = useContext(ThemeContext)
  return (
    <nav className="fixed w-full z-40 bg-white/60 dark:bg-gray-900/60 backdrop-blur-md">
      <div className="container px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">AR</div>
          <div>
            <div className="font-bold">Md Arshad</div>
            <div className="text-xs text-gray-500 dark:text-gray-300">Java Spring Boot • React.js</div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6">
            <ScrollLink to="home" smooth duration={500} className="cursor-pointer">Home</ScrollLink>
            <ScrollLink to="services" smooth duration={500} className="cursor-pointer">Services</ScrollLink>
            <ScrollLink to="projects" smooth duration={500} className="cursor-pointer">Projects</ScrollLink>
            <ScrollLink to="contact" smooth duration={500} className="cursor-pointer">Contact</ScrollLink>
          </div>

          <Link to="/projects/parking-system" className="text-sm px-3 py-1 border rounded">Case Study</Link>

          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-md shadow-sm bg-white dark:bg-gray-800">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
