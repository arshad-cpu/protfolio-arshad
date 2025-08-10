
import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { motion } from 'framer-motion'

export default function ProjectCase() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) return (
    <div className="container px-4 py-20">
      <h2>Project not found</h2>
      <Link to="/">Back home</Link>
    </div>
  )

  return (
    <div className="container px-4 py-20">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Link to="/" className="text-indigo-600">← Back to portfolio</Link>
        <h1 className="text-4xl font-bold mt-4">{project.title}</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">{project.description}</p>

        <section className="mt-8">
          <h3 className="text-2xl font-semibold">Problem</h3>
          <p className="mt-2 text-gray-700 dark:text-gray-300">{project.problem}</p>
        </section>

        <section className="mt-6">
          <h3 className="text-2xl font-semibold">Approach</h3>
          <p className="mt-2 text-gray-700 dark:text-gray-300">{project.approach}</p>
        </section>

        <section className="mt-6">
          <h3 className="text-2xl font-semibold">Results</h3>
          <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
            {project.results.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </section>

        <section className="mt-8">
          <h3 className="text-2xl font-semibold">Media</h3>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {project.images && project.images.map((img, i) => (
              <img key={i} src={img} alt={`${project.title}-${i}`} className="w-full rounded shadow" />
            ))}
          </div>

          {project.video && (
            <div className="mt-6">
              <h4 className="font-semibold">Video demo</h4>
              <div className="mt-3">
                <iframe className="w-full aspect-video rounded" src={project.video.replace('watch?v=','embed/')} title="Demo video" frameBorder="0" allowFullScreen></iframe>
              </div>
            </div>
          )}
        </section>

        <div className="mt-10 flex gap-4">
          <a href="#contact" className="bg-indigo-600 text-white px-5 py-3 rounded">Hire me for similar project</a>
          <a href={project.repo || '#'} className="border px-5 py-3 rounded">View repo</a>
        </div>
      </motion.div>
    </div>
  )
}
