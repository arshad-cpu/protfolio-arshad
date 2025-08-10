
import React, { useRef, useState } from 'react'
import emailjs from 'emailjs-com'

export default function Contact() {
  const form = useRef()
  const [status, setStatus] = useState('')

  const sendEmail = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Use EmailJS (client-side) - replace IDs with your own
      await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
      setStatus('sent')
    } catch (err) {
      console.error('EmailJS failed, fallback to backend', err)
      // fallback: post to backend (optional)
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: form.current.name.value, email: form.current.email.value, subject: form.current.subject.value, message: form.current.message.value })
        })
        if (res.ok) setStatus('sent')
        else throw new Error('Backend failed')
      } catch (err2) {
        setStatus('error')
      }
    }
  }

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="container px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Let’s build something together</h2>
        <div className="max-w-2xl mx-auto">
          <form ref={form} onSubmit={sendEmail} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
            <input name="name" placeholder="Your name" className="w-full mb-3 p-3 rounded border" required />
            <input name="email" placeholder="Email" type="email" className="w-full mb-3 p-3 rounded border" required />
            <input name="subject" placeholder="Subject" className="w-full mb-3 p-3 rounded border" />
            <textarea name="message" rows={5} placeholder="Tell me about your project" className="w-full mb-3 p-3 rounded border" required />
            <div className="flex items-center justify-between">
              <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded">Send Message</button>
              <div className="text-sm text-gray-500 dark:text-gray-300">Or email: <a href="mailto:youremail@example.com" className="text-indigo-400">mdarshad7012@gmail.com</a></div>
            </div>
            <div className="mt-4 text-sm">
              {status === 'sending' && <span>Sending...</span>}
              {status === 'sent' && <span className="text-green-600">Message sent — I will reply soon!</span>}
              {status === 'error' && <span className="text-red-600">Failed to send. Please email directly.</span>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
