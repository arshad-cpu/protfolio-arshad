
import React from 'react'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-100 dark:bg-gray-800">
      <div className="container px-4">
        <motion.h2 initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-3xl font-bold mb-8 text-center">Featured Projects</motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(p => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="bg-white dark:bg-gray-900 p-5 rounded-lg shadow">
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{p.short}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {p.tech && p.tech.map((t,i) => <span key={i} className="text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-700">{t}</span>)}
              </div>
              <div className="flex gap-3">
                <Link to={`/projects/${p.id}`} className="text-indigo-600">Case Study</Link>
                {p.video && <a href={p.video} target="_blank" rel="noreferrer" className="text-indigo-600">Demo</a>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
