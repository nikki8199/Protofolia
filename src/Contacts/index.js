import React, { useState } from 'react'
import './index.css'

function Contacts() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="contact-page">

      {/* Header */}
      <div className="contact-header">
        <h1 className="contact-title">Get In Touch</h1>
        <p className="contact-sub">Feel free to reach out anytime 👋</p>
      </div>

      <div className="contact-wrapper">

        {/* Left — Info */}
        <div className="contact-info">

          <div className="info-card">
            <span className="info-icon">📧</span>
            <div>
              <p className="info-label">Email</p>
              <a className="email" href="mailto:anil15102000@gmail.com">
                anil15102000@gmail.com
              </a>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon">📞</span>
            <div>
              <p className="info-label">Phone</p>
              <a className="num" href="tel:+917672051405">
                +91 7672051405
              </a>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon">📍</span>
            <div>
              <p className="info-label">Location</p>
              <p className="info-value">Hyderabad, India</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <a href="#" className="social-btn">🐙 GitHub</a>
            <a href="#" className="social-btn">💼 LinkedIn</a>
            <a href="#" className="social-btn">🐦 Twitter</a>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Contacts