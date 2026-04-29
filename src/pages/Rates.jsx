import PageHeader from '../components/PageHeader'

const rates = [
  {
    type: 'Double / Twin Room',
    note: '2 people',
    price: '$35',
    per: 'per night',
    icon: '🛏️',
    highlight: false,
  },
  {
    type: 'Single Room',
    note: '1 person',
    price: '$25',
    per: 'per night',
    icon: '🚪',
    highlight: false,
  },
  {
    type: 'Dormitory',
    note: 'Shared room',
    price: '$15',
    per: 'per person / night',
    icon: '🏠',
    highlight: true,
  },
  {
    type: 'Camping',
    note: 'Garden pitch',
    price: '$10',
    per: 'per person / night',
    icon: '⛺',
    highlight: false,
  },
]

export default function Rates() {
  return (
    <div>
      <PageHeader
        eyebrow="Pricing"
        title="Rates & Prices"
        subtitle="Budget-friendly accommodation for every type of traveller"
      />

      <section className="max-w-5xl mx-auto px-5 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {rates.map(r => (
            <div
              key={r.type}
              className={`rounded-2xl p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                r.highlight
                  ? 'bg-forest text-ivory ring-2 ring-amber'
                  : 'bg-ivory border border-leaf/20'
              }`}
            >
              <span className="text-4xl block mb-4">{r.icon}</span>
              <p className={`font-display text-4xl font-bold mb-1 ${r.highlight ? 'text-gold' : 'text-amber'}`}>
                {r.price}
              </p>
              <p className={`font-body text-xs mb-4 ${r.highlight ? 'text-ivory/60' : 'text-bark/60'}`}>
                {r.per}
              </p>
              <p className={`font-display text-lg font-semibold mb-1 ${r.highlight ? 'text-ivory' : 'text-forest'}`}>
                {r.type}
              </p>
              <p className={`font-body text-sm ${r.highlight ? 'text-ivory/70' : 'text-bark'}`}>
                {r.note}
              </p>
            </div>
          ))}
        </div>

        {/* Notes */}
        <div className="bg-ivory border border-leaf/20 rounded-2xl p-8 space-y-4 font-body text-bark leading-relaxed">
          <p className="font-display text-forest text-xl mb-4">Please note</p>
          <p>
            🚿 Our rooms are <strong>not en-suite</strong> — all bathrooms are shared.
          </p>
          <p>
            💵 We keep our prices low because we want to share our piece of Paradise.
            We love it when our guests think they're getting a really good deal.
          </p>
          <p>
            📈 We kept our prices the same from 2012 until 2017, then raised them slightly
            in 2018 due to inflation in Zimbabwe. We believe our rates still offer
            excellent value.
          </p>
          <div className="bg-amber/10 border border-amber/30 rounded-xl p-4 mt-4">
            <p className="font-bold text-forest">⚠️ Payment Note</p>
            <p className="text-sm mt-1">
              We do not currently have card payment facilities. Please bring a reasonable
              amount of <strong>US Dollars in cash</strong>. Most larger supermarkets and
              fuel stations do accept card payments.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
