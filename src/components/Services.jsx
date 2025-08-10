
import React from 'react'
import { motion } from 'framer-motion'

const services = [
  { title: 'API Development', desc: 'RESTful APIs with Spring Boot and secure auth (JWT/OAuth).', icon: '🔌' },
  { title: 'Full-Stack Apps', desc: 'React frontends integrated with Spring Boot backends.', icon: '🧩' },
  { title: 'Microservices', desc: 'Dockerized microservices, CI/CD ready.', icon: '☁️' },
  { title: 'Performance & Security', desc: 'Tuning, caching, OWASP best-practices.', icon: '⚡' }
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="container px-4 text-center">
        <motion.h2 initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-3xl font-bold mb-8">Services I Offer</motion.h2>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.02 }} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
              <div className="text-3xl mb-2">{s.icon}</div>
              <h3 className="font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
