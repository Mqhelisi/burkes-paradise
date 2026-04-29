import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const faqs = [
  {
    q: 'Do you have card payment facilities?',
    a: 'No, we currently only accept cash payments. Please bring US Dollars. Most larger supermarkets and fuel stations in Bulawayo do accept card payments.',
  },
  {
    q: 'Are the bathrooms shared or en-suite?',
    a: 'All our bathrooms are shared — no rooms are en-suite. We keep them clean and well-maintained.',
  },
  {
    q: 'What is included in the room rate?',
    a: 'Room rates include access to the swimming pool, Wi-Fi, shared kitchens, and hot showers. Linen is also included.',
  },
  {
    q: 'Can I camp on the property?',
    a: 'Yes! We have plenty of camping pitches around the garden for US$10 per person per night.',
  },
  {
    q: 'How do I get to Burkes Paradise from central Bulawayo?',
    a: 'You can take a minibus (combi / ET) from the 8th Avenue side of City Hall heading to Burnside. Ask for Inverleith Drive. The fare is around R5 / US$0.50. See our full Directions page for more detail.',
  },
  {
    q: 'Is there parking available?',
    a: 'Yes, there is parking available at the end of our 100m driveway. Look for the stone pillars marked "11 Burkes Paradise" off Inverleith Drive.',
  },
  {
    q: 'Do you accept advance bookings?',
    a: 'Yes! Get in touch via WhatsApp, email, or the contact form on this site and we\'ll confirm availability for you.',
  },
  {
    q: 'Are pets allowed?',
    a: 'We have 3 dogs of our own who are very friendly. Please contact us in advance if you plan to travel with pets.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-leaf/20 rounded-xl overflow-hidden">
      <button
        className="w-full text-left px-6 py-4 flex items-center justify-between bg-ivory hover:bg-cream transition-colors font-body font-bold text-forest"
        onClick={() => setOpen(o => !o)}
      >
        <span>{q}</span>
        <span className={`text-amber text-xl transition-transform duration-200 ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      {open && (
        <div className="px-6 py-4 bg-cream font-body text-bark leading-relaxed text-sm border-t border-leaf/10 fade-up">
          {a}
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <div>
      <PageHeader
        eyebrow="Help"
        title="Frequently Asked Questions"
        subtitle="Quick answers to common questions about staying with us"
      />

      <section className="max-w-3xl mx-auto px-5 py-20 space-y-3">
        {faqs.map(f => (
          <FAQItem key={f.q} {...f} />
        ))}

        <div className="bg-forest rounded-2xl p-8 text-center text-ivory mt-10">
          <p className="font-display text-xl mb-2">Still have a question?</p>
          <p className="font-body text-ivory/70 text-sm mb-6">
            Reach out via WhatsApp for the quickest response, or send us an email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/263782311011"
              target="_blank" rel="noopener noreferrer"
              className="bg-amber hover:bg-gold text-forest font-body font-bold px-8 py-3 rounded transition-colors text-sm"
            >
              💬 WhatsApp Us
            </a>
            <a
              href="mailto:info@burkes-paradise.com"
              className="border border-ivory/30 hover:border-ivory text-ivory font-body px-8 py-3 rounded transition-colors text-sm"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
