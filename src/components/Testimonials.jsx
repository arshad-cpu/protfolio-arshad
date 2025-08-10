
import React from 'react'

const testimonials = [
  { name: 'Client A', role: 'Founder', quote: 'Delivered a robust API and frontend. Fast and professional.' },
  { name: 'Client B', role: 'Product Manager', quote: 'Great communication and delivery — recommended.' }
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-pink-500 text-white">
      <div className="container px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">Clients Say</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white/10 p-6 rounded-lg">
              <p className="italic mb-4">"{t.quote}"</p>
              <h4 className="font-semibold">{t.name}</h4>
              <div className="text-sm">{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
