
import { useState } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError('')

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setSubmitted(true)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError('Sorry, your message could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div>
          <p className="eyebrow">LET'S START A CONVERSATION</p>
          <h1>Have a project in mind? <span>Let's talk.</span></h1>
          <p>
            Tell us a little about your project and what you're looking to
            achieve. We'd love to explore how we can help.
          </p>
        </div>
        <div className="contact-hero-note">
          <span>GOOD THINGS START HERE</span>
          <p>One conversation can be the beginning of a better-built future.</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-details">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's make something <span>meaningful.</span></h2>
          <p className="contact-details-description">
            Whether you're exploring a green building certification or
            planning a sustainability strategy, tell us what you have in mind.
          </p>

          <div className="contact-detail-item">
            <span>01</span>
            <div>
              <h3>Project enquiries</h3>
              <p>Share your goals, questions, and project requirements.</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span>02</span>
            <div>
              <h3>Collaboration</h3>
              <p>Have an idea or a partnership in mind? Let's connect.</p>
            </div>
          </div>

          <div className="contact-detail-item">
            <span>03</span>
            <div>
              <h3>General questions</h3>
              <p>We're happy to hear from you.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          {submitted ? (
            <div className="contact-success">
              <span>✓</span>
              <h2>Thank you, {form.name}.</h2>
              <p>Your enquiry has been sent successfully. We'll be in touch soon.</p>
              <button
                className="primary-btn"
                onClick={() => {
                  setSubmitted(false)
                  setForm({
                    name: '',
                    email: '',
                    company: '',
                    service: '',
                    message: '',
                  })
                }}
              >
                Send another enquiry ↗
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <p className="eyebrow">YOUR PROJECT, YOUR IDEAS</p>
              <h2>Tell us about it.</h2>

              <div className="contact-input-row">
                <label>
                  Your name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                  />
                </label>

                <label>
                  Email address *
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                  />
                </label>
              </div>

              <label>
                Company / organisation
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Where do you work?"
                />
              </label>

              <label>
                What can we help with?
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Select a service</option>
                  <option value="Green building certification">
                    Green building certification
                  </option>
                  <option value="Sustainability consulting">
                    Sustainability consulting
                  </option>
                  <option value="Building performance">
                    Building performance
                  </option>
                  <option value="Environmental strategy">
                    Environmental strategy
                  </option>
                  <option value="Other">Something else</option>
                </select>
              </label>

              <label>
                Tell us a little about your project *
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your project, goals, timeline, or questions..."
                  rows="5"
                  required
                />
              </label>

              {error && <p role="alert">{error}</p>}

              <button
                type="submit"
                className="primary-btn"
                disabled={sending}
              >
                {sending ? 'Sending...' : 'Submit enquiry ↗'}
              </button>

              <p className="contact-form-note">
                * Required fields. Your enquiry will be sent securely through our email service.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
