
import React from 'react'
import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container px-4 py-24 flex flex-col md:flex-row items-center gap-10">
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">I build production-ready web apps with <span className="text-indigo-600 dark:text-indigo-400">Spring Boot</span> & <span className="text-pink-500">React.js</span></h1>
          <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-2xl">Freelance full-stack developer — APIs, microservices, secure auth, and beautiful UX. I help startups and businesses ship features fast and reliably.</p>

          <div className="flex gap-4">
            <ScrollLink to="contact" smooth duration={500} className="bg-indigo-600 text-white px-6 py-3 rounded-full shadow hover:opacity-90 cursor-pointer">Hire Me</ScrollLink>
            <ScrollLink to="projects" smooth duration={500} className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-full hover:bg-indigo-50 dark:hover:bg-gray-700 cursor-pointer">View Work</ScrollLink>
          </div>

          <div className="mt-8 flex gap-4 items-center text-sm text-gray-600 dark:text-gray-300">
            <div>Availability:</div>
            <div className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300">Available for new projects — Aug 2025</div>
          </div>

          <div className="mt-6 text-sm text-gray-600 dark:text-gray-300">Starting rate: <strong>₹1,000/hr</strong> (negotiable — select packages available)</div>
        </motion.div>

        <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="w-full md:w-1/3">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-xl">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-4 border-4 border-indigo-600">
              <img src="20250224_131728.jpg?w=2000" alt="profile" className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
              <h3 className="font-bold">Md Arshad</h3>
              <p className="text-sm text-gray-500 dark:text-gray-300">Full-Stack Developer</p>
              <a href="/Resume.pdf" download className="mt-3 inline-block text-indigo-600">Download Resume</a>
            </div>
          </div>

          <div className="mt-6">
            <video autoPlay muted loop playsInline className="w-full rounded-lg shadow-lg">
              <source src="/20250223_190410.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
