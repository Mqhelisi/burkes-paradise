import { useState } from 'react'
import PageHeader from '../components/PageHeader'

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', message: '' })
  const [status, setStatus]   = useState(null) // 'sending' | 'success' | 'error'
  const [errorMsg, setErrMsg] = useState('')

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    setErrMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
        setErrMsg(data.detail || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      setStatus('error')
      setErrMsg('Could not reach the server. Please email us directly.')
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="We'd love to hear from you — reach out any time"
      />

      <section className="max-w-5xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-16">
        {/* Info */}
        <div className="fade-up space-y-8">
          <div>
            <p className="text-amber font-body text-xs tracking-[0.3em] uppercase mb-4">Details</p>
            <div className="space-y-4 font-body text-bark">
              <div>
                <p className="text-xs uppercase tracking-widest text-bark/50 mb-0.5">Address</p>
                <p className="text-forest font-semibold">11 Inverleith Drive, Burnside</p>
                <p>Bulawayo, Zimbabwe</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-bark/50 mb-0.5">Mobile</p>
                <a href="tel:+263782311011" className="text-forest font-semibold hover:text-canopy transition-colors">
                  +263-782-311-011
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-bark/50 mb-0.5">Email</p>
                <a href="mailto:info@burkes-paradise.com" className="text-forest font-semibold hover:text-canopy transition-colors">
                  info@burkes-paradise.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-forest rounded-2xl p-6 text-ivory">
            <p className="font-display text-xl mb-2">Quickest Response</p>
            <p className="font-body text-ivory/70 text-sm mb-4">
              For the fastest reply, send us a WhatsApp message or use the form opposite.
            </p>
            <a
              href="https://wa.me/263782311011"
              target="_blank" rel="noopener noreferrer"
              className="inline-block bg-amber hover:bg-gold text-forest font-body font-bold px-6 py-2.5 rounded transition-colors text-sm"
            >
              💬 WhatsApp Now
            </a>
          </div>

          <div className="bg-ivory border border-amber/30 rounded-2xl p-6 text-sm font-body text-bark leading-relaxed">
            <p className="font-semibold text-forest mb-1">💵 Payment reminder</p>
            <p>
              It is currently very difficult to draw cash in Zimbabwe. Please bring a
              reasonable amount of <strong>US Dollars in cash</strong> — we do not
              have card payment facilities at present.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="fade-up fade-up-delay-2">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-body text-xs uppercase tracking-widest text-bark mb-1.5" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full bg-ivory border border-leaf/30 rounded-lg px-4 py-3 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              />
            </div>
            <div>
              <label className="block font-body text-xs uppercase tracking-widest text-bark mb-1.5" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full bg-ivory border border-leaf/30 rounded-lg px-4 py-3 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              />
            </div>
            <div>
              <label className="block font-body text-xs uppercase tracking-widest text-bark mb-1.5" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Ask us anything — availability, directions, facilities…"
                className="w-full bg-ivory border border-leaf/30 rounded-lg px-4 py-3 font-body text-forest focus:outline-none focus:border-amber transition-colors resize-none"
              />
            </div>

            {status === 'success' && (
              <div className="bg-leaf/10 border border-leaf/30 rounded-lg px-4 py-3 text-canopy font-body text-sm fade-up">
                ✅ Message sent! We'll be in touch soon.
              </div>
            )}
            {status === 'error' && (
              <div className="bg-terra/10 border border-terra/30 rounded-lg px-4 py-3 text-terra font-body text-sm fade-up">
                ⚠️ {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-forest hover:bg-canopy disabled:opacity-60 text-ivory font-body font-bold py-3.5 rounded-lg transition-colors text-sm tracking-wide"
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
